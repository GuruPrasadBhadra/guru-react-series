import React, { useEffect, useCallback, useRef, useState } from "react";

const PasswordGenerator = () => {
  const [Length, setLength] = useState(10);
  const [Number, setNumber] = useState(false);
  const [Character, setCharacter] = useState(false);
  const [Password, setPassword] = useState("kjadkjhdjdqd");
  const passwordRef = useRef(null);

  const PasswordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if (Number) str += "0123456789";
    if (Character) str += "!@#$%^&*";
    for (let i = 1; i <= Length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    console.log("password is" + pass);
    setPassword(pass);
  }, [Length, Number, Character, setPassword]);

  useEffect(() => {
    PasswordGenerator();
  }, [Length, Number, Character]);

  const copypassword = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(Password);
  };

  return (
    <>
      <div className="w-screen h-screen bg-red-900">
        <div className="fixed flex justify-center inset-x-0 mt-5">
          <div className=" bg-gray-800 w-auto p-5">
            <h1 className="text-2xl text-white text-center mb-2">
              Password Generator
            </h1>
            <div className="flex text-orange-700">
              <input
                type="text"
                value={Password}
                readOnly
                className=" box-shadow-md w-100 outline-solid p-2 rounded cursor-pointer mr-4"
                ref={passwordRef}
              />
              <button
                onClick={copypassword}
                className="p-2 text-white rounded bg-blue-500 cursor-pointer"
              >
                Copy
              </button>
            </div>
            <div className="text-white flex justify-between mt-5 ">
              <div>
                <input
                  type="range"
                  minLength={0}
                  maxLength={100}
                  value={Length}
                  step={1}
                  onChange={(e) => setLength(e.target.value)}
                />
                <label className="text-orange-700">Length: {Length}</label>
              </div>
              <div>
                Number{" "}
                <input
                  type="checkbox"
                  onChange={() => setNumber((prev) => !prev)}
                />
              </div>
              <div>
                Character{" "}
                <input
                  type="checkbox"
                  onChange={() => setCharacter((prev) => !prev)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PasswordGenerator;
