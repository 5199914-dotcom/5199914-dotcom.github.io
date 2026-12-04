$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 750 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    //toggleGrid();


    // TODO 2 - Create Platforms
    //start
    createPlatform(00,200,100,10);
    //start
    createPlatform(200,100,10,500);
    createPlatform(200,600,700,10);
    createPlatform(230,700,10,60);
    createPlatform(900,500,10,155);
    createPlatform(1036,480,50,10);
    createPlatform(1243,610,15,10);
    createPlatform(600, 400, 100,10);
    createPlatform(400, 300, 100, 10);
    //finish
    createPlatform(289,168,100,10);
    //finish




    // TODO 3 - Create Collectables
    createCollectable("diamond", 400, 250, 1, 0.1);
    createCollectable("diamond", 200, 500, 1, 0.1);
    createCollectable("grace", 600, 300, 1, 0.5);

    
    // TODO 4 - Create Cannons
    createCannon("left", 500, 1500);
    createCannon("top", 500, 750);
    createCannon("top", 1000, 2000)
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
