import { OpenAIEmbeddings,ChatOpenAI } from "@langchain/openai"
import { StructuredOutputParser } from "@langchain/core/output_parsers"
import { Collection, MongoClient } from "mongodb"
import {MongoDBAtlasVectorSearch} from "@langchain/mongodb"
import z, { record, Schema } from "zod"
import "dotenv/config"
import { error, log } from "console"
const client = new MongoClient(process.env.MONGODB_ATLAS_URI as string)
const llm = new ChatOpenAI({
model:"gpt-4.1-mini",temperature:0.7,apiKey:process.env.OPENAI_API_KEY})
const itemschema = z.object({
    item_id:z.string(),
    item_name:z.string(),
    item_description:z.string(),
    brand:z.string(),
    manufacture_address:z.object({
        street:z.string(),
        city:z.string(),
        state:z.string(),
        address:z.string(),
        postal_code:z.string(),
        country:z.string(),


    }),
    prices: z.object({
        full_price:z.number(),
        sale_price:z.number(),

    }),
    categories:z.array(z.string()),
    user_reviews:z.array(
        z.object({
            review_date:z.string(),
            rating:z.number(),
            comment:z.string(),


        })
    ),
    notes:z.string()
})

type Item = z.infer<typeof itemschema>
const parser = StructuredOutputParser.fromZodSchema(z.array(itemschema))
async function SettingupDatabaseandCollection():Promise<void> {
    console.log("Setting up database and collection")
    const db = client.db("inventory_databases")
    const collections = await db .listCollections({name:"items"}).toArray()
    if(collections.length>0){
        await db.createCollection("items")
        console.log("Created Items in inventory databases")

    }else{
        console.log("'Items' in inventory already exists in inventory database")
    }
}
async function createVectosearchIndex(){
    try{
         const db = client.db("inventory_database")
         const collection = db.collection("items")
         await collection.dropIndexes()
         const vectorSearchIdx ={
            name:"vector_index",
            type:"vector_search",
            definition:{
                "fields":[
                    {
                        "type":"vector",
                        "path":"embeddings",
                        "numDimensions":768,
                        "similarity":"cosine"
                    }

                ]
               

            }
            
         }
          console.log("creating vector search index..")
          await collection.createSearchIndex(vectorSearchIdx)
          console.log("Successfully created vector index..")
          
    }catch(error){
       console.error("Failed to create vector index...")

    }
}
async function generateSyntheticdata():Promise<Item[]>{
const promptext=`You are a chatbot assistant and your role is to store item data.
Generate 10 furniture store items.
Each record should include 
item_id,item_name,
item_description,
brand,
manufacture_address,
pieces,categories,
user_reviews,notes,
Ensure variety in 
data and realistic values.${parser.getFormatInstructions()}`;

console.log("Generating Synthetic Data");
const response = await llm.invoke(promptext);
return parser.parse(response.content as string);

}
async function createItemSummary(item: Item): Promise<string> {
  return new Promise((resolve) => {
    const Manufacture_details = `Made in ${item.manufacture_address.country}`;
    const categories = item.categories.join(',')
    const userReviews= item.user_reviews.map((review)=>`Rated ${review.rating} on ${review.review_date}:${review.comment} `).join("")
    const basicInfo = `${item.item_name} ${item.item_description} from the brand ${item.brand}`
    resolve(Manufacture_details);
    const notes = item.notes;
    const price =`At full price it cost ${item.prices.full_price} USD on sale it costs ${item.prices.sale_price}USD`
    const summary = `${basicInfo}.Manufacture:${Manufacture_details} ,Price:${price},Categories:${categories},Reviews:${userReviews},Notes:${notes}`
    resolve(summary)
  });
}
async function SeedDatabase(): Promise<void> {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("You successfully Connected to MongoDB...");
    await SettingupDatabaseandCollection()
    await createVectosearchIndex()
    const db = client.db("inventory_databases")
    const collection = db.collection("items")
    await collection.deleteMany({})
    const syntheticdata = await generateSyntheticdata()
    const recordwithsummaries = await Promise.all(
    syntheticdata.map(async (record) => ({
    pageContent: await createItemSummary(record),
    metadata: { ...record },
  }))
)
for(const record of recordwithsummaries ){
    await MongoDBAtlasVectorSearch.fromDocuments(
        [record],
        new OpenAIEmbeddings({
            apiKey:process.env.OPENAI_API_KEY,
            modelName:"text-embedding-3-small"
        }),
        {
            collection,
            indexName:"vector_index",
            textKey:"embedding_text",
            embeddingKey:"embedding"
}
        
    )
    console.log("Successfully created processed and saved record",record.metadata.item_id)
    
}
    console.log("Database Seeding completed")





  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }finally{
    await client.close()
  }
}
SeedDatabase().catch(console.error)

