import { MongoClient, Db } from "mongodb";
import EnvManager from "./env";

class Database {
    private static instance: Database;
    private readonly client: MongoClient;
    private readonly dbPromise: Promise<Db>;

    private constructor() {
        const { env } = EnvManager.getInstance();
        this.client = new MongoClient(env.MONGO_URI);
        this.dbPromise = this.client
            .connect()
            .then((client) => client.db(env.MONGO_DB_NAME));
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public async getDb(): Promise<Db> {
        return this.dbPromise;
    }

    public async ping(): Promise<number> {
        try {
            const db = await this.dbPromise;
            await db.command({ ping: 1 });
            return 1;
        } catch (err) {
            console.error("Database ping error:", err);
            throw err;
        }
    }

    public async connect(): Promise<void> {
        try {
            await this.dbPromise;
            console.log("Database connected successfully.");
        } catch (err) {
            console.error("Database connection error:", err);
            throw err;
        }
    }
}

export default Database;
