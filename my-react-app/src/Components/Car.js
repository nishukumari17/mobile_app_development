function Car(){
    // 1
    const element1 = <h1>Hello, world!</h1>;


    // 2
    const name = "Nishu";
  const element2 = <h1>Hello, {name}!</h1>;


//   3

const imageUrl = "https://picsum.photos/500"; 
  const element3 = <img src={imageUrl} alt=" Image" style={{ borderRadius: '8px'  }} />;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>React JSX Activity Results</h2>
      <hr />

      <h3>Step 1 Output:</h3>
      {element1}

      <h3>Step 2 Output:</h3>
      {element2}

      <h3>Step 3 Output:</h3>
      {element3}
    </div>
  );
}
export default Car;