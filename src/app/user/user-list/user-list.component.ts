import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { UserInterface } from './UserInterface';
import { Router } from '@angular/router';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  private http = inject(HttpClient);
  private router = inject(Router);

  Users: UserInterface[] = [];
  newUser: UserInterface = {
    id: 0,
    name: "",
    lastname: ""
  };

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  showAlert(status: SweetAlertIcon, message: string) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });
    Toast.fire({
      icon: status,
      title: message
    });
  }

  addUser() {
    if (!this.newUser.name.trim() || !this.newUser.lastname.trim()) {
      this.showAlert('warning', 'Nombre y apellido son requeridos');
      return;
    }

    this.http.post<UserInterface>("http://localhost:8080/api/users", this.newUser)
      .subscribe({
        next: () => {
          this.showAlert('success', 'Usuario creado');
          this.getAllUsers();
          this.resetNewUser();
        },
        error: () => {
          this.showAlert('error', 'Error al crear usuario');
        }
      });
  }

  getAllUsers() {
    this.http.get<UserInterface[]>("http://localhost:8080/api/users")
      .subscribe({
        next: (users) => {
          this.Users = users;
        },
        error: () => {
          this.showAlert('error', 'No se pudieron cargar los usuarios');
          this.Users = [];
        }
      });
  }

  private resetNewUser() {
    this.newUser = { id: 0, name: "", lastname: "" };
  }

  ngOnInit() {
    this.getAllUsers();
  }
}