// UI
let gettablinks = document.getElementsByClassName('tablinks'),
    gettabpanels = document.getElementsByClassName('tab-panel'),
    getbtnclose = document.querySelectorAll('.btn-close');

    // console.log(gettablinks);       // HTMLCollection { 0: button.tablinks.active, 1: button.tablinks, 2: button.tablinks, 3: button.tablinks, length: 4 }
    // console.log(gettablinks[0]);       // <button class="tablinks active" type="button" onclick="">

    // console.log(gettabpanels);          // HTMLCollection { 0: div#home.tab-panel, 1: div#profile.tab-panel, 2: div#contact.tab-panel, 3: div#settings.tab-panel, length: 4, … }

    let tabpanels = Array.from(gettabpanels);
    // console.log(tabpanels);     // Array(4) [ div#home.tab-panel, div#profile.tab-panel, div#contact.tab-panel, div#settings.tab-panel ]

    function gettab(eve,link){
        // console.log(eve.target);        // <button class="tablinks active" type="button" onclick="gettab(event,'home')">
        // console.log(eve.currentTarget);     // <button class="tablinks active" type="button" onclick="gettab(event,'home')">

        // console.log(link);          // profile , settings

        // Remove All active
        for(let x = 0; x < gettablinks.length; x++){
            // console.log(x);         // 0 to 3

            gettablinks[x].className = gettablinks[x].className.replace(' active','');

            // hide tabpanel by btn-close
            getbtnclose[x].addEventListener('click',function(){
                this.parentElement.style.display = "none";                
            });
        }

        // Add single active
        // Method 1
        // eve.target.className = "tablinks active";

        // Method 2
        // eve.target.className += " active";

        // Method 3
        // eve.currentTarget.className += " active";

        // Method 4
        // eve.target.className = eve.target.className.replace('tablinks','tablinks active');

        // Method 5
        eve.target.classList.add('active');


        // Hide All Panel 
        tabpanels.forEach(function(tabpanel){
            tabpanel.style.display = "none";
        });

        // Show single Panel 
        document.getElementById(link).style.display = "block";
    }

    document.getElementById('autoclick').click();
























