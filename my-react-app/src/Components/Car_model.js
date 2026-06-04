import React from 'react';

//1
function CarCard({ children }) {
  return (
    <div style={{
      border: '2px solid #333',
      borderRadius: '12px',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      maxWidth: '400px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ fontSize: '12px', color: '#888', uppercase: 'true' }}>
        Vehicle Spotlight
      </div>
      <hr style={{ borderColor: '#ddd', margin: '10px 0' }} />
      
     
      {children}
    </div>
  );
}


export default function CarShowcase() {
  // Car Data (Variables)
  const carBrand = "Tesla";
  const carModel = "M5";
  const basePrice = 45000;
  const taxRate = 0.08; 
  const isElectric = true;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dealership Inventory</h1>

    
      <CarCard>
       
        <h2 style={{ margin: '0 0 10px 0' }}>
          {carBrand} {carModel}
        </h2>

        
        <p style={{ fontWeight: 'bold', color: isElectric ? 'green' : 'crimson' }}>
          Engine Type: {isElectric ? " Fully Electric" : " Gas Powered"}
        </p>

      
        <p>Base Price: {basePrice.toLocaleString()}</p>
        <p>Total Price (with tax): 
          <strong> { (basePrice * (1 + taxRate)).toLocaleString() }</strong>
        </p>

        <button style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 15px',
          borderRadius: '5px',
          cursor: 'pointer',
          width: '100%'
        }}>
          Book Test Drive
        </button>
      </CarCard>
    </div>
  );
}