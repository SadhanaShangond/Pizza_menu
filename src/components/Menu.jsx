import React from 'react';
import { Pizza } from './Pizza';


export function Menu({pizzaData}) {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      {
        pizzaData.length > 0?(
          <ul className='pizzas'>

        {pizzaData.map((pizza) => (
          // <Pizza
          //   key={pizza.name}
          //   name={pizza.name}
          //   ingredients={pizza.ingredients}
          //   photoName={pizza.photoName}
          //   price={pizza.price}
          // />
          <Pizza key={pizza.name} pizzaObj={pizza} />
        ))}

      </ul>
        ):(
        <p>we are working on our menu </p>
      )
      }
    </main>
  );
}
