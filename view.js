// view.js
export const View = {
  showLoading(container) {
    container.innerHTML = `
      <div class="d-flex justify-content-center w-100 py-4">
        <div class="spinner-border" role="status" aria-hidden="true"></div>
      </div>`;
  },

  renderUsers(container, users = []) {
    if (!users || users.length === 0) {
      container.innerHTML = `<div class="col-12"><p class="text-center">No hay usuarios para mostrar.</p></div>`;
      return;
    }

    const html = users.map(u => `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-1">${escapeHtml(u.name)}</h5>
            <p class="mb-1"><strong>Email:</strong> <a href="mailto:${escapeHtml(u.email)}">${escapeHtml(u.email)}</a></p>
            <p class="mb-0"><strong>Ciudad:</strong> ${escapeHtml(u.address?.city ?? 'N/A')}</p>
          </div>
        </div>
      </div>
    `).join('');

    container.innerHTML = html;
  },

  showError(alertsContainer, message) {
    alertsContainer.innerHTML = `
      <div class="alert alert-danger alert-dismissible fade show" role="alert">
        <strong>Error:</strong> ${escapeHtml(message)}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>`;
  },

  clearAlerts(alertsContainer) {
    alertsContainer.innerHTML = '';
  }
};

function escapeHtml(str) {
  if (typeof str !== 'string') return str ?? '';
  return str.replaceAll('&','&amp;')
            .replaceAll('<','&lt;')
            .replaceAll('>','&gt;')
            .replaceAll('"','&quot;')
            .replaceAll("'",'&#039;');
}
