"""Order creation against a real Postgres.

Set TEST_ORDERS_DB=1 with DATABASE_URL pointing at a migrated, seeded,
disposable database. Skipped otherwise, because it writes orders.
"""

import os

import pytest

if os.environ.get("TEST_ORDERS_DB") != "1":
    pytest.skip("needs a disposable database (TEST_ORDERS_DB=1)", allow_module_level=True)

from fastapi.testclient import TestClient

from app.main import app

SERUM = "redensyl-biotin-hair-serum"
DROPS = "iron-bisglycinate-drops"
AMPOULE = "pdrn-scalp-ampoule"


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def _order(client, slugs, **extra):
    lines = [{"slug": s, "offer_qty": 1} for s in slugs]
    return client.post("/api/orders", json={"name": "Test", "phone": "0612345678", "lines": lines, **extra})


@pytest.mark.parametrize(
    ("slugs", "total"),
    [([SERUM], 299), ([SERUM, DROPS], 548), ([SERUM, DROPS, AMPOULE], 817), ([SERUM, SERUM], 598)],
)
def test_any_mix_of_products_is_saved(client, slugs, total) -> None:
    res = _order(client, slugs)
    assert res.status_code == 200, res.text
    body = res.json()
    assert (body["total_sar"], body["currency"], len(body["items"])) == (total, "MAD", len(slugs))
    summary = client.get(f"/api/orders/{body['id']}/summary").json()
    assert summary["order_number"] == body["order_number"]
    assert summary["total_sar"] == total


def test_unknown_product_is_rejected(client) -> None:
    res = _order(client, [SERUM, "nope"])
    assert res.status_code == 422
    assert res.json()["error"]["code"] == "unknown_product"


def test_upsell_at_checkout(client) -> None:
    body = _order(client, [SERUM], upsell_accepted=True).json()
    assert body["total_sar"] == 299 + 219
    assert client.post(f"/api/orders/{body['id']}/upsell").status_code == 409


def test_upsell_from_thank_you_page_applies_once(client) -> None:
    order_id = _order(client, [SERUM]).json()["id"]
    assert client.post(f"/api/orders/{order_id}/upsell").json()["total_sar"] == 299 + 219
    assert client.post(f"/api/orders/{order_id}/upsell").status_code == 409
    assert client.get(f"/api/orders/{order_id}/summary").json()["total_sar"] == 299 + 219
