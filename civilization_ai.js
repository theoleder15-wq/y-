elements.civilized_human = {
    color: "#f2c38b",
    category: "life",
    behavior: behaviors.WANDER,
    state: "solid",

    properties: {
        wood: 0,
        food: 5
    },

    tick: function(pixel) {

        if(!pixel.wood) pixel.wood = 0;
        if(!pixel.food) pixel.food = 5;

        pixel.food -= 0.01;

        if(pixel.food <= 0) {
            deletePixel(pixel.x,pixel.y);
            return;
        }

        for(let dx=-1; dx<=1; dx++){
            for(let dy=-1; dy<=1; dy++){

                let x = pixel.x + dx;
                let y = pixel.y + dy;

                if(!isEmpty(x,y,true)){

                    let target = pixelMap[x][y];

                    if(target.element === "plant"){
                        deletePixel(x,y);
                        pixel.food += 3;
                    }

                    if(target.element === "wood"){
                        deletePixel(x,y);
                        pixel.wood += 2;
                    }

                }
            }
        }

        if(pixel.wood >= 6){

            let bx = pixel.x + (Math.random()<0.5 ? -1:1);
            let by = pixel.y;

            if(isEmpty(bx,by)){
                createPixel("house",bx,by);
                pixel.wood = 0;
            }

        }

        if(Math.random() < 0.001){

            let nx = pixel.x + (Math.random()<0.5?-1:1);
            let ny = pixel.y;

            if(isEmpty(nx,ny)){
                createPixel("civilized_human",nx,ny);
            }

        }

    }
};

elements.house = {
    color: "#8b5a2b",
    behavior: behaviors.WALL,
    category: "solids",
    state: "solid"
};
