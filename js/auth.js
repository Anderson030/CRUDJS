/* ──────────────────────────────────────────────
   auth.js  – registro, login, logout, redirección
   ────────────────────────────────────────────── */
   import { supabase } from './supabase.js';

   /* ╔═════════════ REFERENCIAS DOM ═════════════╗ */
   const tabLogin   = document.getElementById('tab-login');
   const tabSignup  = document.getElementById('tab-signup');
   const formLogin  = document.getElementById('form-login');
   const formSignup = document.getElementById('form-signup');
   const errorLogin = document.getElementById('error-login');
   const errorSignup= document.getElementById('error-signup');
   
   /* ╔═════════ COMPORTAMIENTO DE PESTAÑAS ═══════╗ */
   tabLogin .onclick = () => activarPestaña('login');
   tabSignup.onclick = () => activarPestaña('signup');
   
   function activarPestaña(tipo) {
     const esLogin = tipo === 'login';
     tabLogin .classList.toggle('active', esLogin);
     tabSignup.classList.toggle('active', !esLogin);
     formLogin .classList.toggle('active', esLogin);
     formSignup.classList.toggle('active', !esLogin);
     errorLogin .textContent = '';
     errorSignup.textContent = '';
   }
   
   /* ╔════════════ INICIAR SESIÓN ════════════════╗ */
   formLogin.addEventListener('submit', async e => {
     e.preventDefault();
     const { email, password } = formLogin;
     const { error } = await supabase.auth.signInWithPassword({
       email   : email.value,
       password: password.value
     });
     if (error) {
       errorLogin.textContent = error.message;
       return;
     }
     location.href = 'index.html';
   });
   
   /* ╔════════════ CREAR CUENTA ══════════════════╗ */
   formSignup.addEventListener('submit', async e => {
     e.preventDefault();
     const { nombre, email, password } = formSignup;
   
     /* 1. Alta en el sistema de Auth ------------------------- */
     const { data, error } = await supabase.auth.signUp({
       email   : email.value,
       password: password.value
     });
     if (error) {
       errorSignup.textContent = error.message;
       return;
     }
   
     /* 2. Fila en la tabla usuarios --------------------------- */
     await supabase.from('usuarios').insert({
       id    : data.user.id,
       nombre: nombre.value,
       correo: email.value
     });
   
     location.href = 'index.html';
   });
   
   /* ╔════════════ CERRAR SESIÓN (export) ═════════╗ */
   export async function signOut() {
     await supabase.auth.signOut();
     location.href = 'login.html';
   }
   
   /* ╔════════ REDIRECCIÓN SI YA ESTÁ LOGUEADO ════╗ */
   (async () => {
     const { data: { session } } = await supabase.auth.getSession();
     if (session && !location.pathname.endsWith('index.html')) {
       location.href = 'index.html';
     }
   })();
       