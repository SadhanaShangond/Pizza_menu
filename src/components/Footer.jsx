import React from 'react';

export function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 23;

  // if(hour >= openHour && hour <= closeHour){
  //   alert("we are open")
  // }else{
  //   alert("we are close");
  // }
  let isOpen = hour >= openHour && hour <= closeHour;


  return (
    <footer className='footer'>
      {isOpen ? (
        <div className='order'>
          <p>
            We are open untill {closeHour}:00,Come visit us or Order Online
          </p>
          <button className='btn'>Order</button>
        </div>
      ) : (
        <p>
          We are happy to serve you between {openHour}:00 and {closeHour}:00
        </p>
      )
            /* {new Date().toLocaleTimeString()} , We are currently {" "}
          {isOpen ? `Open`: `Close`} */ }
    </footer>
  );
}
