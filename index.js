require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const PORT = process.env.PORT;
const URL = process.env.URL;
const DATABASE = process.env.DATABASE;
const COLLECTION = process.env.COLLECTION;

const app = express();
app.use(cors());
app.use(express.json());

const con = new MongoClient(URL);

app.post("/sm", (req, res) => {    
	let url = URL;   
        let con = new MongoClient(url);
        let db = con.db(DATABASE);
        let coll = db.collection(COLLECTION);
        
	let name = req.body.name;
	let year = req.body.year;
	let watched = false;
	let doc = {"name":name, "year":year, "watched":watched};
        coll.insertOne(doc)
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });

});

app.get("/gm", (req, res) => {
        let url = URL;   
        let con = new MongoClient(url);
        let db = con.db(DATABASE);
        let coll = db.collection(COLLECTION);

        coll.find().toArray()
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });
});

app.delete("/dm", (req, res) => {       
        let url = URL;   
        let con = new MongoClient(url);
        let db = con.db(DATABASE);
        let coll = db.collection(COLLECTION);

	let _id = req.body._id;
        let doc = {"_id":new ObjectId(_id)};
	console.log(doc);
        coll.deleteOne(doc)
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });

});

app.put("/um", async(req, res) => {       
        let url = URL;   
        let con = new MongoClient(url);
        let db = con.db(DATABASE);
        let coll = db.collection(COLLECTION);

	let _id = req.body._id;
        let filter = {"_id":new ObjectId(_id)};
	console.log(_id);

	let w = await coll.find(filter).toArray();
	console.log(w);

	if(w.lwngth === 0)
	{
		res.status(404).send("Movie Not Found");
	}
	let doc = { $set : { "watched": ! w[0].watched}}
	coll.updateOne(filter, doc)
        .then(response => {
                res.send(response);
        })
        .catch(error => {
                res.send(error);
        });

});

app.listen(PORT, () => {
        console.log("ready @ " + PORT);
});
