import { useEffect, useState } from 'react'

const Bgcolorchange = () => {
 const [color, setColor] = useState(() => {
    return localStorage.getItem("colour") || "olive";
  });

  const colrobj = [
    { colour: "red" },
    { colour: "green" },
    { colour: "blue" },
    { colour: "yellow" },
  ];

  const setcolourlocalstorage = (colour) => {
    setColor(colour);
  };

  useEffect(() => {
    localStorage.setItem("colour", color);
  }, [color]);

  return (
    <>
      <div
        className="w-screen h-screen text-white"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center  inset-x-0 bottom-12">
          {colrobj.map((elem, i) => {
            return (
              <div key={i}>
                <button
                  className="rounded-md shadow-md p-2 mx-4"
                  style={{ backgroundColor: elem.colour }}
                  onClick={() => setcolourlocalstorage(elem.colour)}
                >
                  {elem.colour}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Bgcolorchange