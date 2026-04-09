/**
 * PAGE PRINCIPALE - ACCUEIL
 * ========================
 * 
 * Cette page affiche les deux composants TypeScript convertis:
 * 1. Greeting - Composant fonctionnel (Code 01)
 * 2. Counter - Composant de classe (Code 02)
 * 
 * La page est créée avec Next.js et TypeScript pour démontrer
 * la conversion complète d'une application React en TypeScript.
 */

'use client'; // Utiliser comme composant client (pour les hooks et événements)

import React, { useState } from 'react';
import Greeting from '../components/Greeting';
import Counter from '../components/Counter';
import '../styles/globals.css';

/**
 * Interface pour les données du formulaire
 */
interface FormData {
  name: string;
}

/**
 * Composant principal de la page d'accueil
 * 
 * @returns JSX.Element - La page complète avec les deux composants
 */
export default function Home(): JSX.Element {
  // État pour le nom saisi par l'utilisateur
  const [formData, setFormData] = useState<FormData>({ name: 'TypeScript' });

  /**
   * Gestionnaire de changement du champ de saisie
   * 
   * @param event - L'événement du changement du champ
   */
  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const { value } = event.target;
    setFormData({ name: value || 'Ami' });
  };

  /**
   * Réinitialiser le formulaire
   */
  const handleReset = (): void => {
    setFormData({ name: 'TypeScript' });
  };

  return (
    <main className="main-container">
      {/* En-tête de la page */}
      <header className="header">
        <h1 className="header-title">🚀 Conversion React en TypeScript</h1>
        <p className="header-subtitle">
          Démonstration complète avec composants fonctionnels et de classe
        </p>
      </header>

      {/* Section d'introduction */}
      <section className="intro-section">
        <div className="intro-card">
          <h2>📚 À propos de cette page</h2>
          <p>
            Cette application démontre la conversion de code React standard en TypeScript.
            Vous verrez les améliorations en matière de sécurité des types et de maintenabilité.
          </p>
        </div>
      </section>

      {/* Formulaire pour modifier le nom */}
      <section className="form-section">
        <div className="form-card">
          <h2>✏️ Personnalisez le salutation</h2>
          <div className="form-group">
            <label htmlFor="nameInput" className="form-label">
              Entrez votre nom:
            </label>
            <input
              id="nameInput"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Votre nom..."
              className="form-input"
              aria-label="Champ de saisie du nom"
            />
          </div>
          <div className="form-buttons">
            <button
              onClick={handleReset}
              className="form-button reset-button"
              type="button"
              aria-label="Réinitialiser le formulaire"
            >
              🔄 Réinitialiser
            </button>
          </div>
        </div>
      </section>

      {/* Conteneur des composants */}
      <section className="components-section">
        <div className="components-grid">
          {/* Composant Greeting - Code 01 */}
          <div className="component-card">
            <div className="component-badge">Code 01 - Composant Fonctionnel</div>
            <Greeting name={formData.name} />
          </div>

          {/* Composant Counter - Code 02 */}
          <div className="component-card">
            <div className="component-badge">Code 02 - Composant de Classe</div>
            <Counter />
          </div>
        </div>
      </section>

      {/* Section explications */}
      <section className="explanation-section">
        <div className="explanation-card">
          <h2>📖 Explications de la conversion</h2>
          
          <div className="explanation-item">
            <h3>✅ Code 01 - Composant Fonctionnel</h3>
            <ul>
              <li>Création d'une <strong>interface GreetingProps</strong> pour les props</li>
              <li>Utilisation de <strong>React.FC</strong> pour la typage</li>
              <li>Spécification que la prop <strong>name</strong> est de type <strong>string</strong></li>
              <li>Sécurité garantie: TypeScript empêche de passer des types invalides</li>
            </ul>
          </div>

          <div className="explanation-item">
            <h3>✅ Code 02 - Composant de Classe</h3>
            <ul>
              <li>Création d'une <strong>interface CounterState</strong> pour le state</li>
              <li>Typage du composant: <strong>Component&lt;{'{}'}, CounterState&gt;</strong></li>
              <li>Typage des événements: <strong>React.MouseEvent&lt;HTMLButtonElement&gt;</strong></li>
              <li>Type de retour explicite: <strong>JSX.Element</strong></li>
              <li>Meilleure performance et évite les erreurs runtime</li>
            </ul>
          </div>

          <div className="explanation-item">
            <h3>🎯 Avantages du TypeScript</h3>
            <ul>
              <li><strong>Détection d'erreurs</strong> avant l'exécution</li>
              <li><strong>Autocomplétion</strong> améliorée dans l'IDE</li>
              <li><strong>Documentation</strong> intégrée dans le code</li>
              <li><strong>Maintenabilité</strong> facilitée pour les gros projets</li>
              <li><strong>Refactoring</strong> plus sûr et rapide</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 - Checkpoint TypeScript | GOMYCODE
        </p>
      </footer>
    </main>
  );
}
