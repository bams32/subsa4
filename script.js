// /* ===========================
//    FONCTIONS PRINCIPALES
// =========================== */

// // Variables globales
// let currentModal = null;
// let currentSlide = 0;

// // Variables pour le système d'authentification
// let currentUser = null;
// let isLoggedIn = false;

// /* ===========================
//    GESTION DES MODALES
// =========================== */

// function openModal(modalId) {
//     closeModal();
//     currentModal = document.getElementById(modalId);
//     if (currentModal) {
//         currentModal.style.display = 'block';
//         document.body.style.overflow = 'hidden';
//     }
// }

// function closeModal() {
//     if (currentModal) {
//         currentModal.style.display = 'none';
//         currentModal = null;
//         document.body.style.overflow = 'auto';
//     }
// }

// function showModal(type) {
//     switch(type) {
//         case 'housing':
//             openModal('housing-category');
//             break;
//         case 'jobs':
//             openModal('jobs-category');
//             break;
//         default:
//             alert('Service bientôt disponible ! 🚀');
//     }
// }

// /* ===========================
//    FONCTIONS DE NAVIGATION
// =========================== */

// function showHousingList() {
//     // Simuler l'affichage de la liste des logements
//     filterServices('logement');
//     closeModal();
//     // Faire défiler vers la section des services
//     document.getElementById('serviceDetailsGrid').scrollIntoView({ behavior: 'smooth' });
// }

// function showJobList() {
//     // Simuler l'affichage de la liste des emplois
//     filterServices('emploi');
//     closeModal();
//     // Faire défiler vers la section des services
//     document.getElementById('serviceDetailsGrid').scrollIntoView({ behavior: 'smooth' });
// }

// /* ===========================
//    GESTION DE LA RECHERCHE
// =========================== */

// function handleMainSearch() {
//     const searchInput = document.getElementById('mainSearchInput');
//     const searchTerm = searchInput.value.trim();
    
//     if (searchTerm.length > 0) {
//         document.getElementById('searchTerm').textContent = searchTerm;
//         document.getElementById('selectedCity').textContent = 'Recherche globale';
//         openModal('search-results');
//     }
// }

// function toggleFilters() {
//     const filterBtn = document.getElementById('filterBtn');
//     const existingPanel = document.getElementById('filterPanel');
    
//     if (existingPanel) {
//         hideFilters();
//         return;
//     }
    
//     filterBtn.classList.add('active');
//     showFilters();
// }

// function showFilters() {
//     const filterPanel = document.createElement('div');
//     filterPanel.id = 'filterPanel';
//     filterPanel.innerHTML = `
//         <div style="background: white; margin: 10px 30px; padding: 20px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); border: 2px solid var(--primary-blue);">
//             <h4 style="margin: 0 0 15px 0; color: var(--dark-text); display: flex; align-items: center;">
//                 <i class='bx bx-filter' style="margin-right: 8px; color: var(--primary-blue);"></i>
//                 Filtres de recherche
//             </h4>
            
//             <div style="margin-bottom: 15px;">
//                 <label style="display: block; margin-bottom: 5px; font-weight: 600; color: var(--medium-text);">Prix maximum</label>
//                 <input type="range" min="1000" max="10000" value="5000" 
//                        oninput="updatePriceDisplay(this.value)" 
//                        style="width: 100%; margin-bottom: 5px;">
//                 <div style="text-align: center; color: var(--primary-blue); font-weight: 600;" id="priceDisplay">5000 MAD</div>
//             </div>
            
//             <div style="margin-bottom: 15px;">
//                 <label style="display: block; margin-bottom: 5px; font-weight: 600; color: var(--medium-text);">Ville</label>
//                 <select style="width: 100%; padding: 8px; border: 1px solid var(--border-light); border-radius: 5px;">
//                     <option value="">Toutes les villes</option>
//                     <option value="casablanca">Casablanca</option>
//                     <option value="rabat">Rabat</option>
//                     <option value="marrakech">Marrakech</option>
//                     <option value="fes">Fès</option>
//                     <option value="tangier">Tanger</option>
//                 </select>
//             </div>
            
//             <div style="display: flex; gap: 10px; margin-top: 10px;">
//                 <button onclick="applyFilters()" style="flex: 1; padding: 12px; background: var(--primary-blue); color: var(--light-gray); border: none; border-radius: 8px; font-weight: 600;">Appliquer</button>
//                 <button onclick="resetFilters()" style="flex: 1; padding: 12px; background: var(--light-bg); color: var(--medium-text); border: 1px solid var(--border-light); border-radius: 8px; font-weight: 600;">Réinitialiser</button>
//             </div>
//         </div>
//     `;
//     document.querySelector('.search-container').after(filterPanel);
// }

// function hideFilters() {
//     const filterPanel = document.getElementById('filterPanel');
//     if (filterPanel) {
//         filterPanel.remove();
//     }
//     document.getElementById('filterBtn').classList.remove('active');
// }

// function updatePriceDisplay(value) {
//     document.getElementById('priceDisplay').textContent = value + ' MAD';
// }

// function applyFilters() {
//     const mainSearchInput = document.getElementById('mainSearchInput');
//     const searchTerm = mainSearchInput.value || 'Recherche avec filtres';
    
//     document.getElementById('searchTerm').textContent = searchTerm;
//     document.getElementById('selectedCity').textContent = 'Filtres appliqués';
    
//     hideFilters();
//     openModal('search-results');
// }

// function resetFilters() {
//     const filterPanel = document.getElementById('filterPanel');
//     if (filterPanel) {
//         const range = filterPanel.querySelector('input[type="range"]');
//         const select = filterPanel.querySelector('select');
        
//         if (range) range.value = 5000;
//         if (select) select.value = '';
        
//         updatePriceDisplay(5000);
//     }
// }

// /* ===========================
//    FILTRAGE DES SERVICES
// =========================== */

// function filterServices(category) {
//     // Retirer la classe active de tous les boutons
//     document.querySelectorAll('.filter-btn').forEach(btn => {
//         btn.classList.remove('active');
//         btn.style.background = 'transparent';
//         if (btn.id === 'filter-logement') {
//             btn.style.color = 'var(--primary-blue)';
//         } else if (btn.id === 'filter-emploi') {
//             btn.style.color = 'var(--success-green)';
//         } else {
//             btn.style.color = 'var(--primary-blue)';
//         }
//     });

//     // Activer le bouton sélectionné
//     const activeBtn = document.getElementById(`filter-${category}`);
//     if (activeBtn) {
//         activeBtn.classList.add('active');
//         if (category === 'logement') {
//             activeBtn.style.background = 'var(--primary-blue)';
//             activeBtn.style.color = 'var(--light-gray)';
//         } else if (category === 'emploi') {
//             activeBtn.style.background = 'var(--success-green)';
//             activeBtn.style.color = 'var(--light-gray)';
//         } else {
//             activeBtn.style.background = 'var(--primary-blue)';
//             activeBtn.style.color = 'var(--light-gray)';
//         }
//     }

//     // Filtrer les éléments
//     document.querySelectorAll('.service-item').forEach(item => {
//         if (category === 'all' || item.dataset.category === category) {
//             item.style.display = 'block';
//         } else {
//             item.style.display = 'none';
//         }
//     });
// }

// /* ===========================
//    NAVIGATION
// =========================== */

// function setActiveNav(element, section) {
//     // Retirer active de tous les éléments nav
//     document.querySelectorAll('.nav-item').forEach(item => {
//         item.classList.remove('active');
//     });
    
//     // Ajouter active à l'élément cliqué
//     element.classList.add('active');
    
//     // Logique de navigation selon la section
//     switch(section) {
//         case 'home':
//             // Retourner à l'accueil
//             break;
//         case 'housing':
//             showModal('housing');
//             break;
//         case 'jobs':
//             showModal('jobs');
//             break;
//         case 'profile':
//             openModal('profile');
//             break;
//         case 'favorites':
//             openModal('favorites');
//             break;
//     }
// }

// /* ===========================
//    FONCTIONS UTILITAIRES
// =========================== */

// function toggleElement(element) {
//     element.classList.toggle('active');
// }

// function showCategoryDetails(category) {
//     closeModal();
    
//     switch(category) {
//         case 'housing':
//             openModal('housing-category');
//             break;
//         case 'jobs':
//             openModal('jobs-category');
//             break;
//         default:
//             alert('Nouvelle catégorie bientôt disponible ! 🚀');
//     }
// }

// /* ===========================
//    INITIALISATION
// =========================== */

// // Fermer les modales en cliquant à l'extérieur
// window.onclick = function(event) {
//     if (event.target.classList.contains('modal')) {
//         closeModal();
//     }
// }

// // Gestion des touches clavier
// document.addEventListener('keydown', function(event) {
//     if (event.key === 'Escape') {
//         closeModal();
//         hideFilters();
//     }
// });

// // Initialisation au chargement de la page
// document.addEventListener('DOMContentLoaded', function() {
//     console.log('SubsaMa - Application initialisée ✅');
    
//     // Initialiser les événements de recherche
//     const searchInput = document.getElementById('mainSearchInput');
//     if (searchInput) {
//         searchInput.addEventListener('keypress', function(e) {
//             if (e.key === 'Enter') {
//                 handleMainSearch();
//             }
//         });
//     }
// });

// /* ===========================
//    SYSTÈME D'AUTHENTIFICATION
// =========================== */

// // Fonctions d'authentification
// function switchAuthTab(tab) {
//     const loginTab = document.getElementById('login-tab');
//     const registerTab = document.getElementById('register-tab');
//     const loginForm = document.getElementById('login-form');
//     const registerForm = document.getElementById('register-form');

//     if (tab === 'login') {
//         loginTab.classList.add('active');
//         registerTab.classList.remove('active');
//         loginTab.style.color = 'var(--primary-blue)';
//         loginTab.style.borderBottomColor = 'var(--primary-blue)';
//         registerTab.style.color = 'var(--medium-text)';
//         registerTab.style.borderBottomColor = 'transparent';
//         loginForm.style.display = 'block';
//         registerForm.style.display = 'none';
//     } else {
//         registerTab.classList.add('active');
//         loginTab.classList.remove('active');
//         registerTab.style.color = 'var(--primary-blue)';
//         registerTab.style.borderBottomColor = 'var(--primary-blue)';
//         loginTab.style.color = 'var(--medium-text)';
//         loginTab.style.borderBottomColor = 'transparent';
//         registerForm.style.display = 'block';
//         loginForm.style.display = 'none';
//     }
// }

// function handleLogin() {
//     const email = document.getElementById('login-email').value;
//     const password = document.getElementById('login-password').value;

//     if (!email || !password) {
//         alert('Veuillez remplir tous les champs');
//         return;
//     }

//     // Simulation de connexion réussie
//     currentUser = {
//         email: email,
//         name: 'Utilisateur',
//         isProfileComplete: false
//     };
//     isLoggedIn = true;

//     closeModal();
    
//     // Afficher la modal de finalisation du profil
//     setTimeout(() => {
//         openModal('profile-setup-modal');
//     }, 500);

//     alert('Connexion réussie ! Finalisez maintenant votre profil.');
// }

// function handleRegister() {
//     const name = document.getElementById('register-name').value;
//     const email = document.getElementById('register-email').value;
//     const phone = document.getElementById('register-phone').value;
//     const country = document.getElementById('register-country').value;
//     const city = document.getElementById('register-city').value;
//     const password = document.getElementById('register-password').value;
//     const terms = document.getElementById('register-terms').checked;

//     if (!name || !email || !phone || !country || !city || !password) {
//         alert('Veuillez remplir tous les champs obligatoires');
//         return;
//     }

//     if (!terms) {
//         alert('Veuillez accepter les conditions d\'utilisation');
//         return;
//     }

//     // Simulation d'inscription réussie
//     currentUser = {
//         name: name,
//         email: email,
//         phone: phone,
//         country: country,
//         city: city,
//         isProfileComplete: false
//     };
//     isLoggedIn = true;

//     // Afficher le nom dans la modal de profil
//     const profileNameDisplay = document.getElementById('profile-name-display');
//     if (profileNameDisplay) {
//         profileNameDisplay.textContent = name;
//     }

//     closeModal();
    
//     // Afficher la modal de finalisation du profil
//     setTimeout(() => {
//         openModal('profile-setup-modal');
//     }, 500);

//     alert('Compte créé avec succès ! Finalisez maintenant votre profil.');
// }

// function completeProfileSetup() {
//     if (!currentUser) return;

//     const bio = document.getElementById('profile-bio').value;
//     const status = document.getElementById('profile-status').value;
    
//     // Récupérer les langues sélectionnées
//     const languages = Array.from(document.querySelectorAll('#profile-setup-modal input[type="checkbox"]:checked'))
//         .filter(cb => cb.value !== 'housing' && cb.value !== 'jobs' && cb.value !== 'services' && cb.value !== 'community')
//         .map(cb => cb.value);
    
//     // Récupérer les intérêts sélectionnés
//     const interests = Array.from(document.querySelectorAll('#profile-setup-modal input[type="checkbox"]:checked'))
//         .filter(cb => ['housing', 'jobs', 'services', 'community'].includes(cb.value))
//         .map(cb => cb.value);

//     // Mettre à jour les informations utilisateur
//     currentUser.bio = bio;
//     currentUser.status = status;
//     currentUser.languages = languages;
//     currentUser.interests = interests;
//     currentUser.isProfileComplete = true;

//     closeModal();
    
//     // Afficher la modal de publication
//     setTimeout(() => {
//         openModal('publish-modal');
//     }, 500);

//     alert('Profil complété ! Vous pouvez maintenant publier votre première annonce.');
// }

// // Fonctions de publication d'annonces
// function selectAdType(type) {
//     // Reset tous les boutons
//     document.querySelectorAll('.ad-type-btn').forEach(btn => {
//         btn.style.borderColor = 'var(--border-light)';
//         btn.style.background = 'var(--light-gray)';
//     });

//     // Masquer tous les formulaires
//     document.querySelectorAll('.ad-form').forEach(form => {
//         form.style.display = 'none';
//     });

//     // Activer le type sélectionné
//     const selectedBtn = document.getElementById(`ad-type-${type}`);
//     if (selectedBtn) {
//         selectedBtn.style.borderColor = type === 'logement' ? 'var(--primary-blue)' : 'var(--success-green)';
//         selectedBtn.style.background = type === 'logement' ? 'rgba(52, 152, 219, 0.1)' : 'rgba(39, 174, 96, 0.1)';
//     }

//     // Afficher le formulaire correspondant
//     const form = document.getElementById(`${type === 'logement' ? 'housing' : 'job'}-form`);
//     if (form) {
//         form.style.display = 'block';
//     }

//     // Afficher la section photos
//     const photoSection = document.getElementById('photo-section');
//     if (photoSection) {
//         photoSection.style.display = 'block';
//     }

//     // Activer le bouton publier
//     const publishBtn = document.getElementById('publish-btn');
//     if (publishBtn) {
//         publishBtn.disabled = false;
//     }
// }

// function publishAd() {
//     // Ici vous pourriez ajouter la logique pour envoyer l'annonce à votre backend
//     alert('Annonce publiée avec succès ! Elle sera visible après modération.');
//     closeModal();
// }

// // Modifier la fonction pour le bouton publier dans la navigation
// function showPublishModal() {
//     if (!isLoggedIn) {
//         openModal('auth-modal');
//     } else if (!currentUser || !currentUser.isProfileComplete) {
//         openModal('profile-setup-modal');
//     } else {
//         openModal('publish-modal');
//     }
// }

// /* ===========================
//    FONCTIONS AUXILIAIRES
// =========================== */

// function simulateProvider() {
//     alert('Redirection vers le formulaire de publication d\'annonce...\n\nÉtapes suivantes:\n1. Créer un compte propriétaire\n2. Ajouter photos et description\n3. Définir le prix et conditions\n4. Validation par notre équipe');
// }

// function createAccount() {
//     alert('Fonction de création de compte à implémenter avec le backend');
// }

// function simulateSearch() {
//     const searchTerm = document.getElementById('searchInput')?.value || 'Tous les logements';
//     const selectedCity = document.getElementById('citySelect')?.value || 'Casablanca';
    
//     const searchTermEl = document.getElementById('searchTerm');
//     const selectedCityEl = document.getElementById('selectedCity');
    
//     if (searchTermEl) searchTermEl.textContent = searchTerm;
//     if (selectedCityEl) selectedCityEl.textContent = selectedCity;
    
//     openModal('search-results');
// }

// // Initialisation au chargement de la page
// document.addEventListener('DOMContentLoaded', function() {
//     console.log('AfriConnect - Application initialisée ✅');
    
//     // Initialiser les événements de recherche
//     const searchInput = document.getElementById('mainSearchInput');
//     if (searchInput) {
//         searchInput.addEventListener('keypress', function(e) {
//             if (e.key === 'Enter') {
//                 handleMainSearch();
//             }
//         });
//     }
// });

// /* ===========================
//    FONCTIONS DE SERVICE
// =========================== */

// function showServiceDetails(serviceType) {
//     // Service temporairement désactivé
//     alert('Services bientôt disponibles ! 🚀\\n\\nNous travaillons pour vous offrir plus de catégories prochainement.');
//     return;
// }