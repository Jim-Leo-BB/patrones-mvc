// controller.js
import { fetchUsers } from './model.js';
import { View } from './view.js';

const userListEl = document.getElementById('user-list');
const alertsEl = document.getElementById('alerts');

async function initApp() {
  try {
    View.clearAlerts(alertsEl);
    View.showLoading(userListEl);

    const users = await fetchUsers();
    View.renderUsers(userListEl, users);
  } catch (err) {
    View.showError(alertsEl, err.message || 'Error desconocido al cargar datos.');
    userListEl.innerHTML = '';
    console.error(err);
  }
}

initApp();
