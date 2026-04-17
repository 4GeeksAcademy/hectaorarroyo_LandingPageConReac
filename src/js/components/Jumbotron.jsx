import React from "react";

const Jumbotron = () => {
  return (
    <div className="mt-5">
      <div className="p-5 mb-4 bg-secondary-subtle rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-4 fw-normal">A Warm Welcome!</h1>
          <p className="col-md-12 fs-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
          <button className="btn btn-primary btn-lg">
            Call to action!
          </button>
        </div>
      </div>
    </div>
  );
};

export default Jumbotron;