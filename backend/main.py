from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
from . import models, database, auth_utils

app = FastAPI()

# Pydantic Schemas
class UserRegisterSchema(BaseModel):
    full_name: str
    email: str
    password: str
    role: str

class UserLoginSchema(BaseModel):
    email: str
    password: str

class OrderItemSchema(BaseModel):
    name: str
    quantity: int
    price: float

class OrderSchema(BaseModel):
    customer_email: str
    restaurant_id: int
    total_amount: float
    items: List[OrderItemSchema]

class MenuItemCreateSchema(BaseModel):
    name: str
    description: str
    price: float
    image_url: str
    restaurant_id: int

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
models.Base.metadata.create_all(bind=database.engine)

@app.get("/")
def read_root():
    return {"message": "FoodDash API is running"}

@app.post("/api/register")
def register(user_data: UserRegisterSchema, db: Session = Depends(database.get_db)):
    # Check if user exists
    existing_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash password
    hashed_pwd = auth_utils.get_password_hash(user_data.password)
    
    # Create User
    new_user = models.User(
        full_name=user_data.full_name,
        email=user_data.email,
        hashed_password=hashed_pwd,
        role=user_data.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"message": "User registered successfully"}

@app.post("/api/login")
def login(login_data: UserLoginSchema, db: Session = Depends(database.get_db)):
    # Find user
    user = db.query(models.User).filter(models.User.email == login_data.email).first()
    if not user or not auth_utils.verify_password(login_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Create token
    access_token = auth_utils.create_access_token(data={"sub": user.email})
    return {
        "access_token": access_token, 
        "token_type": "bearer",
        "user": {
            "email": user.email,
            "full_name": user.full_name,
            "role": user.role
        }
    }

@app.get("/api/restaurants")
def get_restaurants(db: Session = Depends(database.get_db)):
    restaurants = db.query(models.Restaurant).all()
    
    # Seed data if empty
    if not restaurants:
        seed_data = [
            models.Restaurant(name="Burger Artisan", category="Gourmet Burgers", rating=4.8, delivery_time="20-30 min", image_url="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800"),
            models.Restaurant(name="Pasta Roma", category="Italian", rating=4.6, delivery_time="25-35 min", image_url="https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800"),
            models.Restaurant(name="Sushi Sakura", category="Japanese", rating=4.9, delivery_time="30-45 min", image_url="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800"),
            models.Restaurant(name="Taco Fiesta", category="Mexican", rating=4.5, delivery_time="15-25 min", image_url="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800"),
            models.Restaurant(name="Green Garden", category="Healthy", rating=4.7, delivery_time="20-30 min", image_url="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800"),
            models.Restaurant(name="Dim Sum House", category="Chinese", rating=4.8, delivery_time="35-50 min", image_url="https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800"),
        ]
        db.add_all(seed_data)
        db.commit()
        
        # Add menu items for each seeded restaurant
        all_res = db.query(models.Restaurant).all()
        for res in all_res:
            db.add_all([
                models.MenuItem(name="Signature Dish", description="Our best-selling specialized creation", price=12.99, image_url="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400", restaurant_id=res.id),
                models.MenuItem(name="Popular Choice", description="Everyone's favorite comfort food", price=9.50, image_url="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400", restaurant_id=res.id)
            ])
        db.commit()
        restaurants = db.query(models.Restaurant).all()
        
    return restaurants

@app.get("/api/restaurants/{restaurant_id}")
def get_restaurant_details(restaurant_id: int, db: Session = Depends(database.get_db)):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant

@app.get("/api/restaurants/{restaurant_id}/menu")
def get_restaurant_menu(restaurant_id: int, db: Session = Depends(database.get_db)):
    menu_items = db.query(models.MenuItem).filter(models.MenuItem.restaurant_id == restaurant_id).all()
    return menu_items

@app.post("/api/menu")
def create_menu_item(item: MenuItemCreateSchema, db: Session = Depends(database.get_db)):
    new_item = models.MenuItem(**item.dict())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@app.put("/api/menu/{item_id}")
def update_menu_item(item_id: int, item: MenuItemCreateSchema, db: Session = Depends(database.get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    for key, value in item.dict().items():
        setattr(db_item, key, value)
    
    db.commit()
    db.refresh(db_item)
    return db_item

@app.delete("/api/menu/{item_id}")
def delete_menu_item(item_id: int, db: Session = Depends(database.get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted successfully"}

@app.post("/api/orders")
def create_order(order_data: OrderSchema, db: Session = Depends(database.get_db)):
    new_order = models.Order(
        customer_email=order_data.customer_email,
        restaurant_id=order_data.restaurant_id,
        total_amount=order_data.total_amount,
        status="Pending"
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    for item in order_data.items:
        new_order_item = models.OrderItem(
            order_id=new_order.id,
            menu_item_name=item.name,
            quantity=item.quantity,
            price=item.price
        )
        db.add(new_order_item)
    
    db.commit()
    return {"message": "Order placed successfully", "order_id": new_order.id}

@app.get("/api/restaurants/{restaurant_id}/orders")
def get_restaurant_orders(restaurant_id: int, db: Session = Depends(database.get_db)):
    orders = db.query(models.Order).filter(models.Order.restaurant_id == restaurant_id).all()
    return orders

@app.patch("/api/orders/{order_id}/status")
def update_order_status(order_id: int, status: str, db: Session = Depends(database.get_db)):
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    db_order.status = status
    db.commit()
    db.refresh(db_order)
    return db_order

@app.get("/api/orders/customer/{email}")
def get_customer_orders(email: str, db: Session = Depends(database.get_db)):
    orders = db.query(models.Order).filter(models.Order.customer_email == email).order_by(models.Order.id.desc()).all()
    return orders
