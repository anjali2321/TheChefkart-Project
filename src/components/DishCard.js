import React from 'react';
import './DishCard.css';

function DishCard({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }) {
    return (
        <div className="dish-card">
            <img src={dish.image} alt={dish.name} className="dish-image" />
            <div className="dish-details">
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <div className="card-actions">
                    <button onClick={() => onViewIngredients(dish)}>
                        Ingredients
                    </button>
                    {isSelected ? (
                        <button className="remove-btn" onClick={() => onRemoveDish(dish.id)}>
                            Remove
                        </button>
                    ) : (
                        <button className="add-btn" onClick={() => onAddDish(dish.id)}>
                            Add
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DishCard;