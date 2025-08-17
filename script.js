
<script>
    document.addEventListener("contextmenu", function(event){
        event.preventDefault();
    });

    document.addEventListener("keydown", function(event) {
        if (event.ctrlKey && (event.key === "u" || event.key === "U")) {
            event.preventDefault();
        }
        if (event.key === "F12" || (event.ctrlKey && event.shiftKey && event.key === "I")) {
            event.preventDefault();
        }
    });
</script>

<script>
    (function() {
        let devtools = { open: false, orientation: null };
        let threshold = 160;

        let checkDevTools = function() {
            let widthThreshold = window.outerWidth - window.innerWidth > threshold;
            let heightThreshold = window.outerHeight - window.innerHeight > threshold;

            if ((widthThreshold || heightThreshold) && !devtools.open) {
                alert("A inspeção de código está bloqueada!");
                window.location.reload();
            }

            devtools.open = widthThreshold || heightThreshold;
        };

        window.addEventListener("resize", checkDevTools);
        window.addEventListener("load", checkDevTools);
    })();
</script>
