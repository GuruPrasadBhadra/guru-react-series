import { current } from "@reduxjs/toolkit";
import config from "../../conf/config";
import { Client, Account, ID } from "appwrite";

class AuthService {
  Client = new Client();
  account;
  constructor() {
    this.Client.setEndpoint(config.appwriteEndPoint).setProject(
      config.appwriteProjectId,
    );
    this.account = new Account(this.Client);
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
        this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      throw error;
    }
  }

  // Login Method

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession({ email, password });
    } catch (error) {
      throw error;
    }
  }

  // check user login

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      throw error;
    }
    return null;
  }

  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      throw error;
    }
  }
}

const authService = new AuthService();

export default authService;
