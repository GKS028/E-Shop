import {map} from 'rxjs/operators';
import {AuthService} from '../../Services/auth.service';


export function appInitializer(authService: AuthService):()=> Promise<void> {
  return () => 
    new Promise((resolve) => {
    authService.refreshUser().subscribe(() => {
        resolve()
    })
  })

}