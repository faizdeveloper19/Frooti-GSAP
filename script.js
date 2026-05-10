var tl = gsap.timeline({scrollTrigger:{
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    // markers: true,
}})

// Replaced 'orange' sync labels with 'mango'
tl.to("#frooti-main",{
    top: "110%",
    left: "0%"
}, 'mango')

tl.to("#mango-cut",{
    top:"160%",
    left: "23%"
}, 'mango')

tl.to("#mango",{
    width: "20%",
    top:"160%",
    right: "10%"
}, 'mango')

tl.to("#leaf",{
    top:"110%",
    rotate: "130deg",
    left: "70%"
}, 'mango')

tl.to("#leaf2",{
    top:"110%",
    rotate: "130deg",
    left: "0%"
}, 'mango')


var tl2 = gsap.timeline({scrollTrigger:{
    trigger: ".three",
    start: "0% 95%",
    end: "20% 50%",
    scrub: true,
    // markers: true,
}})

// Replaced 'ca' sync labels with 'fr' (for frooti)
tl2.from("#frooti-bottle",{
    rotate: "-90deg",
    top: "110%",
    left: "-100%",
}, 'fr')

tl2.from("#frooti-cone",{
    rotate: "90deg",
    top: "110%",
    left: "100%",
}, 'fr')

tl2.to("#frooti-main",{
    width:"35%",
    top: "208%",
    left: "33%",
}, 'fr')