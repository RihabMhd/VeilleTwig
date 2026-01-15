import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TwigPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Twig",
      subtitle: "Le Template Engine de Symfony",
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-12">
          <div className="text-center space-y-6">
            <h1 className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Twig
            </h1>
            <h2 className="text-4xl text-gray-700 font-light">Le Template Engine de Symfony</h2>
          </div>
          <div className="w-40 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full"></div>
          <p className="text-2xl text-gray-500 font-light">Une introduction pratique aux templates modernes</p>
        </div>
      )
    },
    {
      title: "Sommaire",
      subtitle: "Plan de la présentation",
      content: (
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            {[
              { num: 1, title: "Les Template Engines", icon: "🔧" },
              { num: 2, title: "Le Problème", icon: "❌" },
              { num: 3, title: "Architecture MVC", icon: "🏗️" },
              { num: 4, title: "Pourquoi Twig ?", icon: "✨" },
              { num: 5, title: "Qu'est-ce que Twig ?", icon: "📚" },
              { num: 6, title: "Comment ça fonctionne ?", icon: "⚙️" },
              { num: 7, title: "Syntaxe - Variables", icon: "📝" },
            ].map((item) => (
              <div key={item.num} className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                <p className="font-bold text-lg flex items-center gap-2">
                  <span className="text-2xl">{item.icon}</span>
                  {item.num}. {item.title}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {[
              { num: 8, title: "Syntaxe - Boucles", icon: "🔄" },
              { num: 9, title: "Héritage", icon: "🧬" },
              { num: 10, title: "Sécurité", icon: "🔒" },
              { num: 11, title: "Performance", icon: "⚡" },
              { num: 12, title: "Comparaison", icon: "🆚" },
              { num: 13, title: "Intégration", icon: "🔌" },
              { num: 14, title: "Résumé", icon: "🎯" },
            ].map((item) => (
              <div key={item.num} className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                <p className="font-bold text-lg flex items-center gap-2">
                  <span className="text-2xl">{item.icon}</span>
                  {item.num}. {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Les Template Engines",
      subtitle: "Qu'est-ce que c'est ?",
      content: (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-blue-800">💡 En bref</h3>
            <p className="text-2xl leading-relaxed">Un outil pour <span className="font-bold text-blue-600">séparer</span> le code PHP et HTML</p>
          </div>
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-8 rounded-2xl shadow-lg">
            <p className="text-2xl">🎯 <span className="font-bold">Résultat :</span> Code plus propre et lisible !</p>
          </div>
        </div>
      )
    },
    {
      title: "Le Problème",
      subtitle: "HTML + PHP mélangés",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-red-700 flex items-center gap-2">
              <span className="text-3xl">❌</span> Avant (PHP natif)
            </h3>
            <pre className="bg-white p-5 rounded-xl text-base overflow-x-auto shadow-inner">
{`<html>
  <?php foreach($users as $user) { ?>
    <p><?php echo $user['name']; ?></p>
  <?php } ?>
</html>`}
            </pre>
            <p className="mt-4 text-xl text-red-700 font-semibold">→ Difficile à lire !</p>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-green-700 flex items-center gap-2">
              <span className="text-3xl">✅</span> Avec Twig
            </h3>
            <pre className="bg-white p-5 rounded-xl text-base overflow-x-auto shadow-inner">
{`<html>
  {% for user in users %}
    <p>{{ user.name }}</p>
  {% endfor %}
</html>`}
            </pre>
            <p className="mt-4 text-xl text-green-700 font-semibold">→ Clair et simple !</p>
          </div>
        </div>
      )
    },
    {
      title: "Architecture MVC",
      subtitle: "Où est le template ?",
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5">
            <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
              <p className="text-3xl mb-3">📊</p>
              <p className="text-2xl font-bold text-pink-700">Model</p>
              <p className="text-xl text-gray-700">Les données</p>
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
              <p className="text-3xl mb-3">🎮</p>
              <p className="text-2xl font-bold text-indigo-700">Controller</p>
              <p className="text-xl text-gray-700">La logique PHP</p>
            </div>
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-6 rounded-2xl shadow-lg border-4 border-blue-500 transform hover:scale-105 transition-transform">
              <p className="text-3xl mb-3">👁️</p>
              <p className="text-2xl font-bold text-blue-700">View = Twig</p>
              <p className="text-xl text-gray-700">L'affichage HTML</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Pourquoi utiliser Twig ?",
      subtitle: "Les avantages",
      content: (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-4xl mb-4">✨</p>
            <p className="text-2xl font-bold text-blue-700 mb-2">Séparation</p>
            <p className="text-lg text-gray-700">PHP et HTML séparés</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-4xl mb-4">📖</p>
            <p className="text-2xl font-bold text-green-700 mb-2">Lisibilité</p>
            <p className="text-lg text-gray-700">Facile à comprendre</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-4xl mb-4">🔒</p>
            <p className="text-2xl font-bold text-yellow-700 mb-2">Sécurité</p>
            <p className="text-lg text-gray-700">Protection XSS automatique</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-4xl mb-4">👥</p>
            <p className="text-2xl font-bold text-purple-700 mb-2">Collaboration</p>
            <p className="text-lg text-gray-700">Dev + Designer ensemble</p>
          </div>
        </div>
      )
    },
    {
      title: "Qu'est-ce que Twig ?",
      subtitle: "Présentation",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-indigo-700 flex items-center gap-3">
              <span className="text-4xl">📚</span> Historique
            </h3>
            <div className="space-y-3 text-xl">
              <p>Créé par <span className="font-bold text-indigo-600">Fabien Potencier</span></p>
              <p className="text-lg text-gray-600">(Créateur de Symfony)</p>
              <p className="mt-4 text-2xl font-bold">2009</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-blue-700 flex items-center gap-3">
              <span className="text-4xl">🎯</span> Utilisation
            </h3>
            <p className="text-xl">Template engine officiel de <span className="font-bold text-blue-600">Symfony</span></p>
            <p className="text-xl mt-3">Très populaire en PHP</p>
          </div>
        </div>
      )
    },
    {
      title: "Comment Twig fonctionne ?",
      subtitle: "Le processus",
      content: (
        <div className="space-y-6">
          <div className="space-y-5">
            {[
              { num: 1, text: "Controller prépare les données", color: "blue" },
              { num: 2, text: "Données passées à Twig", color: "indigo" },
              { num: 3, text: "Twig compile le template", color: "purple" },
              { num: 4, text: "HTML final créé", color: "pink" },
            ].map((step) => (
              <div key={step.num} className={`bg-gradient-to-r from-${step.color}-50 to-${step.color}-100 p-5 rounded-xl shadow-lg flex items-center gap-5`}>
                <span className={`bg-${step.color}-500 text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg`}>
                  {step.num}
                </span>
                <p className="text-xl font-semibold text-gray-800">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl shadow-lg">
            <p className="text-2xl">💾 <span className="font-bold">Cache</span> = Super rapide !</p>
          </div>
        </div>
      )
    },
    {
      title: "Syntaxe de Base (1)",
      subtitle: "Afficher des variables",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-blue-700">Afficher une variable</h3>
            <pre className="bg-white p-6 rounded-xl text-2xl shadow-inner text-center">
              {'{{ nom }}'}
            </pre>
            <p className="mt-4 text-xl text-gray-600">Exemple : <code className="bg-white px-3 py-1 rounded">{'{{ user.name }}'}</code></p>
          </div>
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-yellow-700">Condition (if)</h3>
            <pre className="bg-white p-6 rounded-xl text-lg shadow-inner">
{`{% if user.age > 18 %}
  <p>Adulte</p>
{% else %}
  <p>Mineur</p>
{% endif %}`}
            </pre>
          </div>
        </div>
      )
    },
    {
      title: "Syntaxe de Base (2)",
      subtitle: "Boucles et filtres",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-green-700">Boucle (for)</h3>
            <pre className="bg-white p-6 rounded-xl text-lg shadow-inner">
{`{% for user in users %}
  <p>{{ user.name }}</p>
{% endfor %}`}
            </pre>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-purple-700">Filtres</h3>
            <div className="space-y-3 text-xl">
              <p><code className="bg-white px-3 py-1 rounded">{'{{ nom|upper }}'}</code> → MAJUSCULES</p>
              <p><code className="bg-white px-3 py-1 rounded">{'{{ texte|length }}'}</code> → longueur</p>
              <p><code className="bg-white px-3 py-1 rounded">{'{{ prix|number_format }}'}</code> → format</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Héritage des Templates",
      subtitle: "Réutiliser le code",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-indigo-700">Template parent (layout.twig)</h3>
            <pre className="bg-white p-5 rounded-xl text-sm shadow-inner overflow-x-auto">
{`<html>
  <head>
    {% block title %}{% endblock %}
  </head>
  <body>
    {% block content %}{% endblock %}
  </body>
</html>`}
            </pre>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-700">Template enfant (page.twig)</h3>
            <pre className="bg-white p-5 rounded-xl text-sm shadow-inner overflow-x-auto">
{`{% extends "layout.twig" %}

{% block title %}Ma Page{% endblock %}

{% block content %}
  <h1>Contenu de ma page</h1>
{% endblock %}`}
            </pre>
          </div>
        </div>
      )
    },
    {
      title: "Sécurité",
      subtitle: "Protection automatique",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-green-700 flex items-center gap-3">
              <span className="text-4xl">🔒</span> Protection XSS
            </h3>
            <p className="text-xl mb-4">Twig protège automatiquement contre les attaques</p>
            <pre className="bg-white p-5 rounded-xl text-base shadow-inner">
{`{{ user.comment }}
→ <script> devient &lt;script&gt;`}
            </pre>
          </div>
          <div className="bg-gradient-to-r from-red-50 to-red-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-red-700 flex items-center gap-3">
              <span className="text-4xl">❌</span> Ne JAMAIS faire
            </h3>
            <div className="space-y-3 text-xl">
              <p>• Logique métier dans les templates</p>
              <p>• Requêtes SQL dans les vues</p>
              <p>• Boucles trop complexes</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Performance",
      subtitle: "Twig est-il rapide ?",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-4 text-blue-700 flex items-center gap-3">
              <span className="text-4xl">🚀</span> Compilation
            </h3>
            <p className="text-xl">Twig compile les templates en PHP</p>
            <p className="text-xl">Résultat sauvegardé dans le cache</p>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-4 text-green-700 flex items-center gap-3">
              <span className="text-4xl">⚡</span> Résultat
            </h3>
            <p className="text-3xl font-bold text-center text-green-600">≈ Même vitesse que PHP natif</p>
          </div>
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-xl shadow-lg text-center">
            <p className="text-2xl">💡 Toujours activer le cache en production !</p>
          </div>
        </div>
      )
    },
    {
      title: "Comparaison",
      subtitle: "Twig vs autres solutions",
      content: (
        <div className="space-y-5">
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-2xl shadow-lg">
            <p className="text-2xl font-bold mb-3">🆚 Twig vs Blade (Laravel)</p>
            <p className="text-xl text-gray-700">Très similaires, syntaxe différente</p>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg">
            <p className="text-2xl font-bold mb-3">🆚 Twig vs Smarty</p>
            <p className="text-xl text-gray-700">Twig est plus moderne et rapide</p>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl shadow-lg">
            <p className="text-2xl font-bold mb-3">🆚 Twig vs PHP natif</p>
            <p className="text-xl text-gray-700">Twig : plus propre et sûr</p>
            <p className="text-xl text-gray-700">PHP natif : plus simple au début</p>
          </div>
        </div>
      )
    },
    {
      title: "Résumé",
      subtitle: "Points importants",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8 rounded-2xl shadow-xl">
            <h3 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🎯 À retenir
            </h3>
            <div className="space-y-4 text-xl">
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Sépare PHP et HTML
              </p>
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Code plus lisible et sûr
              </p>
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Syntaxe simple et claire
              </p>
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Héritage de templates
              </p>
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Protection XSS automatique
              </p>
              <p className="flex items-center gap-3">
                <span className="text-2xl">✅</span> Performances excellentes
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-100 to-green-200 p-8 rounded-2xl shadow-lg text-center">
            <p className="text-4xl font-bold mb-3">Merci ! 🎉</p>
            <p className="text-2xl text-gray-700">Des questions ?</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-10 min-h-[650px] flex flex-col">
          <div className="mb-8">
            {currentSlide > 1 && (
              <>
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
                  {slides[currentSlide].title}
                </h1>
                <h2 className="text-2xl text-gray-500 font-light">
                  {slides[currentSlide].subtitle}
                </h2>
              </>
            )}
          </div>

          <div className="flex-1 overflow-y-auto mb-8">
            {slides[currentSlide].content}
          </div>

          <div className="flex items-center justify-between pt-6 border-t-2 border-gray-200">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                currentSlide === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
              }`}
            >
              <ChevronLeft size={24} />
              Précédent
            </button>

            <div className="text-center">
              <p className="text-gray-600 font-semibold text-lg mb-3">
                {currentSlide + 1} / {slides.length}
              </p>
              <div className="flex gap-2 justify-center">
                {slides.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      index === currentSlide ? 'bg-blue-500 w-8' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                currentSlide === slides.length - 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
              }`}
            >
              Suivant
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwigPresentation;