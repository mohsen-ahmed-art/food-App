import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userGuard: CanActivateFn = (route, state) => {
   const _router = inject(Router);
   if (localStorage.getItem('userToken') !== null && localStorage.getItem('role')==='SystemUser'){
     return true;
   } else {
    _router.navigate(['/dashboard'])
     return false;
   }
 
};
