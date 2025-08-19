import { Injectable, OnInit } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LogService {
  
  get isLogged(){
    return localStorage.getItem("token") !== null
  }

  setToken(newValue : string){
    localStorage.setItem("token", newValue)
  }
  
  clearToken(){
    localStorage.removeItem("token")
  }

  getToken(){
    return localStorage.getItem("token")
  }
}
