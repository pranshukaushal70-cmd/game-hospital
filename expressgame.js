const express = require("express");
const app = express();
const users = [{
    name: "john",
    kidneys: [{
        healthy: false,
    }]
}];

app.use(express.json());

app.get("/", function (req, res) {
    const johnkidneys = users[0].kidneys;
    const numberofkidneys = johnkidneys.length;
    let numberofhealthykidneys = 0;
    for (let i = 0; i < johnkidneys.length; i++) {
        if (johnkidneys[i].healthy) {
            numberofhealthykidneys = numberofhealthykidneys + 1;
        }
    }
    const numberofunhealthykidneys = numberofkidneys - numberofhealthykidneys;
    res.json({
        numberofkidneys,
        numberofhealthykidneys,
        numberofunhealthykidneys
    })
})

app.post("/", function (req, res) {
    const ishealthy = req.body.ishealthy;
    users[0].kidneys.push({
        healthy: ishealthy
    })
    res.json({
        msg: "Done !"
    })
})
app.put("/", function (req, res) {
    for (let i = 0; i < users[0].kidneys.length; i++) {
        users[0].kidneys[i].healthy = true;
    }
    res.json({});
})

// you are deleting all unhealthy kidneys by delete command
// only if atleat one unhealthy kidney is there otherwise error 411 occurs
app.delete("/", function (req, res) {
    if (isthereatleastoneunhealthykidney()) {
        const newkidneys = [];
        for (let i = 0; i < users[0].kidneys.length; i++) {
            if (users[0].kidneys[i].healthy) {
                newkidneys.push({
                    healthy: true
                })
            }
        }
        users[0].kidneys = newkidneys;
        res.json({ msg: "done!" });
    }
    else {
        console.log("else block executes");
        res.status(411).json({
            msg : "you have no unhealthy kidneys"
        })
    }
})
function isthereatleastoneunhealthykidney() {
    let atleastoneunhealthykidney = false;
    for (let i = 0; i < users[0].kidneys.length; i++) {
        if (!users[0].kidneys[i].healthy) {
            atleastoneunhealthykidney = true;
        }
    }
    console.log("result :" , atleastoneunhealthykidney);
    return atleastoneunhealthykidney;
}

app.listen(3000);
