import { current } from "@reduxjs/toolkit";
import config from "../../conf/config";
import { Client, Account, ID } from "appwrite";

class AuthService {
  client = new Client();
  account;
  constructor() {
    this.client.setEndpoint(config.appwriteEndPoint).setProject(
      config.appwriteProjectId,
    );
    this.account = new Account(this.client);
  }

  //signup method

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name,
      );
      if (userAccount) {
        //call login method or whatever you want
        //old code ---- this.login({ email, password });
         return await this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log(error)
    }
  }

  // Login Method

  async login({ email, password }) {
    try {
      console.log(email,password)
      return await this.account.createEmailPasswordSession({ email, password });
    } catch (error) {
      console.log(error)
    }
  }

  // check user login

  // async getCurrentUser() {
  //   try {
  //     return await this.account.get();
  //   } catch (error) {
  //     //console.log(error)
  //      return null;
  //   }
  //   return null;
  // }

  async getCurrentUser() {
  try {
    const user = await this.account.get();
    return user;
  } catch (error) {
    console.log("No active Appwrite session");
    return null;
  }
}

  async logout() {
    try {
     return await this.account.deleteSessions();
    } catch (error) {
      console.log(error)
    }
  }
}

const authService = new AuthService();

export default authService;
