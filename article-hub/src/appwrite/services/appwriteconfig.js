import config from "../../conf/config";
import { Client,Databases, Storage,Query } from "appwrite";



class appwriteConfig{
    client=new Client();
    databases;
    bucket;

    constructor(){
        this.client.setEndpoint(config.appwriteEndPoint).setProject(config.appwriteProjectId);
        this.databases=new Databases(this.client);
        this.bucket=new Storage(this.client)
    }

}