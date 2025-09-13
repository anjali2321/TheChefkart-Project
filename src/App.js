import React, { useState } from 'react';
import dishes from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import './App.css';

function App() {
    const [selectedCategory, setSelectedCategory] = useState('MAIN COURSE');
    const [searchTerm, setSearchTerm] = useState('');
    const [vegOnly, setVegOnly] = useState(false);
    const [selectedDishes, setSelectedDishes] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDish, setCurrentDish] = useState(null);

    const filteredDishes = dishes.filter(dish => {
        const matchesCategory = dish.mealType === selectedCategory;
        const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesVeg = !vegOnly || dish.type === 'VEG';
        return matchesCategory && matchesSearch && matchesVeg;
    });

    const handleAddDish = (dishId) => {
        if (!selectedDishes.includes(dishId)) {
            setSelectedDishes([...selectedDishes, dishId]);
        }
    };

    const handleRemoveDish = (dishId) => {
        setSelectedDishes(selectedDishes.filter(id => id !== dishId));
    };

    const handleViewIngredients = (dish) => {
        setCurrentDish(dish);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentDish(null);
    };

    return (
        <div className="app">
            <h1 className="app-title">TheChefKart Party Menu</h1>
            <Filters
                activeCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                vegOnly={vegOnly}
                onVegOnlyChange={setVegOnly}
            />
            <DishList
                dishes={filteredDishes}
                onAddDish={handleAddDish}
                onRemoveDish={handleRemoveDish}
                selectedDishes={selectedDishes}
                onViewIngredients={handleViewIngredients}
            />
            {isModalOpen && <IngredientModal dish={currentDish} onClose={handleCloseModal} />}
        </div>
    );
}

export default App;