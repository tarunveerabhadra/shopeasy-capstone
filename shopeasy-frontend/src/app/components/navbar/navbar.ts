import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  constructor(
    public userService: UserService,
    public cartService: CartService,
    private router: Router
  ) {}

  logout(): void {
    this.userService.logout();
    this.cartService.clearCart();
    this.router.navigate(['/login']);
  }
}