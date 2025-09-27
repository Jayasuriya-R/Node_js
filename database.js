const { MongoClient }= require('mongodb')
const URI = 
"mongodb+srv://jayasuryasurya933_db_user:jC6nlYAcEv3qrW3K@nodeproject.xzo1gg3.mongodb.net/"

const client = new MongoClient(URI)

const dbName = 'Demo';

async function main(){
    await client.connect();
    console.log('connected');
    const db = client.db(dbName);
    const collection = db.collection('DemoData')
    
    const data = await collection.find({}).toArray();
    console.log(data)

    const input = {
        Name : "Abi",
        Age : "15"
    }

    const insertResult = await collection.insertMany([input])
    console.log(insertResult)

    return 'done'
}

main().then(console.log).catch(console.error).finally(client.close())