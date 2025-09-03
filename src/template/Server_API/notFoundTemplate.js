const notFoundTemplate = () => {
  return `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <link rel="icon" href="" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Manmed Health Server - API Not Found</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            margin: 0;
            padding: 0;
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
          }
    
          .container {
            margin: 20px;
            text-align: center;
            width: 400px;
            padding: 40px 10px;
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
          }
    
          .button:hover {
            background-color: #7d00c5ff;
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
          <h1>Oops! API Not Found</h1>
          <p>The API you are looking for does not exist.</p>
          <a href="${process.env.BACKEND_SERVER}" class="button">Go to Server</a>
        </div>
      </body>
    </html>
    `;
};

module.exports = notFoundTemplate;
