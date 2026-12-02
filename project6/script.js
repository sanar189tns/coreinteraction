 // STEP 1: Find the element where the time goes.
    var clock = document.querySelector('#clock');

// STEP 2: A function that reads the time and shows it.
    function tick() {

        var now = new Date();         // the current date and time
        var h = now.getHours();       // 0 to 23
        var m = now.getMinutes();     // 0 to 59
        var s = now.getSeconds();     // 0 to 59

        // padStart adds a 0 in front of single numbers: 7 becomes 07
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var ss = String(s).padStart(2, '0');

        clock.textContent = hh + ':' + mm + ':' + ss;

        // STEP 3: Your design. Change how the clock looks depending on the time.
        // Use h, m or s. Change colors, fonts, sizes, images, text...
        if (h < 12) {
            // morning
            document.body.style.backgroundColor = 'white';
            document.body.style.color = 'powderblue';
            document.body.style.filter = 'blur(5px)';    
        } else if (h < 18) {
            // afternoon
            document.body.style.backgroundColor = 'lightBlue';
            document.body.style.color = 'white';
            document.body.style.fontSize = '15vw';
            document.body.style.filter = 'blur(0px)';
            
        } else {
            // evening and night
            document.body.style.backgroundColor = 'blue';
            document.body.style.color = 'white';
            document.body.style.fontSize = '20vw';
            document.body.style.filter = 'blur(20px)';
        }
    }
    document.body.style.fontFamily='times-new-roman';
    
    
// STEP 4: Run tick once now, then again every 1000 milliseconds (1 second).
    // tick();
    setInterval(tick, 1000);


