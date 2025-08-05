import React, { useContext } from "react";
import PixabayContext from "../context/PixabayContext";
import PixabayState from "../context/PixabayState";

const PixabayNavbar = () => {
  const { fetchImageByCategory, setQuery } = useContext(PixabayContext);
  return (
    <>
      <div className="container text-center my-3">
        <button
          onClick={() => fetchImageByCategory("nature")}
          type="button"
          className="btn btn-outline-primary mx-3"
        >
          Nature
        </button>
        <button
          onClick={() => fetchImageByCategory("science")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          Science
        </button>
        <button
          onClick={() => fetchImageByCategory("computer")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Computer
        </button>
        <button
          onClick={() => fetchImageByCategory("buildings")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          Buildings
        </button>
        <button
          onClick={() => fetchImageByCategory("sports")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          Sports
        </button>
        <button
          onClick={() => fetchImageByCategory("transportation")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          Transportation
        </button>
        <button
          onClick={() => fetchImageByCategory("travel")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Travel
        </button>
        <button
          onClick={() => fetchImageByCategory("food")}
          type="button"
          className="btn btn-outline-primary"
        >
          Food
        </button>
      </div>
      <div className="container" style={{ width: "800px" }}>
        <input type="text" onChange={(e)=>setQuery(e.target.value)} className="form-control bg-dark text-light"></input>
      </div>
    </>
  );
};

const PixabayImages = () => {
  const { imageData } = useContext(PixabayContext);

  return (
    <div className="container my-5">
      <div className="flex">
        {imageData.map((image) => (
          <div key={image.id}>
            <div className="item hover_effect">
              <img src={image.largeImageURL} alt="Loading" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PixabayClone = ({ onBack }) => {
  return (
    <>
      <button onClick={onBack} className="back-button">
        ← Back to Home
      </button>
      
      <PixabayState>
        <PixabayNavbar />
        <PixabayImages />
      </PixabayState>
    </>
  );
};

export default PixabayClone; 