from sqlalchemy.orm import Session

from app.crud.item import create_item, get_item, list_items
from app.models.item import Item
from app.schemas.item import ItemCreate


def create_item_service(db: Session, item_in: ItemCreate) -> Item:
    return create_item(db=db, item_in=item_in)


def get_item_service(db: Session, item_id: int) -> Item | None:
    return get_item(db=db, item_id=item_id)


def list_items_service(db: Session) -> list[Item]:
    return list_items(db=db)
