import { Component, inject } from '@angular/core';
import { LogService } from '../../services/log-service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  _logService : LogService = inject(LogService)

  changeLog(){
    if (this._logService.isLogged) {
      this._logService.clearToken()
    }
    else{
      this._logService.setToken("Je me connecte")
    }
  }
}
