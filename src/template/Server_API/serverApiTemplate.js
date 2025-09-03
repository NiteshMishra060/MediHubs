const serverApiTemplate = (isServer) => {
  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <link rel="icon" href="" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${isServer ? "Manmed Health Server" : "Manmed Health Server API"}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f9f9f9;
          margin: 0;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          min-height: 100vh;
        }
  
        .container {
          margin: 20px;
          width: 500px;
          text-align: center;
          padding: 40px 20px;
          border-radius: 10px;
          background-color: #ffffff;
          box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease-in-out;
        }
  
        .container:hover {
          transform: translateY(-5px);
        }
  
        h1 {
          color: rgba(0, 112, 253, 0.8);
          text-shadow: 1px 1px 1px rgb(0, 0, 0);
          text-align: center;
          margin-bottom: 20px;
        }
  
        p {
          color: #666666;
          margin-bottom: 30px;
        }
  
        .button {
          padding: 12px 24px;
          background-color: #a200ffff;
          color: #ffffff;
          border: none;
          border-radius: 5px;
          text-decoration: none;
          transition: background-color 0.3s;
          cursor: pointer;
        }
  
        .button:hover {
          background-color: #7d00c5ff;
        }
  
        .api-image {
          width: 300px;
          margin-top: 40px;
        }
  
        @media only screen and (max-width: 400px) {
          .container {
            width: 90%;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Welcome to Manmed Health ${isServer ? "Server" : "API"}</h1>
        <p>We're launching soon. Stay tuned!</p>
        <a
          href="${
            isServer
              ? `${process.env.BACKEND_SERVER}/api/v1`
              : process.env.BACKEND_SERVER
          }"
          class="button"
          >Explore ${isServer ? "APIs" : "Server"}</a>
        <img class="api-image" draggable="false" src="${
          isServer
            ? "https://img.freepik.com/free-vector/hand-drawn-flat-design-website-hosting-illustration_23-2149261566.jpg?t=st=1711395610~exp=1711399210~hmac=cd45357bb65c20686a4e255534ae31f07636a99acc609f60239d8bd1b51754ec&w=740"
            : "https://img.freepik.com/free-vector/application-programming-interface-concept-illustration_114360-9135.jpg?t=st=1711391595~exp=1711395195~hmac=33affd36ca7d31477eba719a90937e189166c03baad28f02ff8f45efcfa80977&w=740"
        }"
        alt="Image" />
      </div>
    </body>
  </html>`;
};

module.exports = serverApiTemplate;
