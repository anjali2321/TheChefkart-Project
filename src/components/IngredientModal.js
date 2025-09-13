import React from 'react';
import './IngredientModal.css';

function IngredientModal({ dish, onClose }) {
    if (!dish) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-button" onClick={onClose}>&times;</button>
                <h2>{dish.name} Ingredients</h2>
                <p>{dish.description}</p>
                <ul>
                    {dish.ingredients.map((ingredient, index) => (
                        <li key={index}>
                            {ingredient.name}: {ingredient.quantity}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default IngredientModal;