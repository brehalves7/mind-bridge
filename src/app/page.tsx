"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FaMobile,
  FaUsers,
  FaShieldAlt,
  FaLightbulb,
  FaBrain,
} from "react-icons/fa";

interface Testimonial {
  id: string;
  content: string;
  category: string;
  likes: number;
  createdAt: string;
  // Removemos 'liked' pois será controlado pelo backend
}

const categoriesData = [
  {
    title: "Ansiedade Digital",
    subcategories: [],
    icon: FaBrain,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    borderColor: "border-purple-200",
  },
  {
    title: "Dependência de Telas",
    subcategories: [],
    icon: FaMobile,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
    borderColor: "border-blue-200",
  },
  {
    title: "Relacionamentos",
    subcategories: [],
    icon: FaUsers,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
    borderColor: "border-green-200",
  },
  {
    title: "Bullying",
    subcategories: [],
    icon: FaShieldAlt,
    color: "from-red-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-red-50 to-orange-50",
    borderColor: "border-red-200",
  },
  {
    title: "Outros Tópicos",
    subcategories: [],
    icon: FaLightbulb,
    color: "from-yellow-500 to-amber-500",
    bgColor: "bg-gradient-to-br from-yellow-50 to-amber-50",
    borderColor: "border-yellow-200",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Carregar depoimentos da API
  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/testimonials");
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      } else {
        console.error("Erro ao carregar depoimentos");
      }
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !selectedCategory) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: content.trim(),
          category: selectedCategory,
        }),
      });

      if (response.ok) {
        const newTestimonial = await response.json();
        setTestimonials((prev) => [newTestimonial, ...prev]);
        setContent("");
        setSelectedCategory("");

        // Feedback visual de sucesso
        alert("Depoimento enviado com sucesso!");
      } else {
        const error = await response.json();
        alert(error.error || "Erro ao enviar depoimento");
      }
    } catch (error) {
      console.error("Error submitting testimonial:", error);
      alert("Erro de conexão. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (id: string) => {
    try {
      const response = await fetch(`/api/testimonials/${id}/like`, {
        method: "POST",
      });

      if (response.ok) {
        const result = await response.json();

        // Atualizar o testimonial na lista
        setTestimonials((prev) =>
          prev.map((testimonial) =>
            testimonial.id === id
              ? { ...testimonial, likes: result.testimonial.likes }
              : testimonial
          )
        );
      } else {
        console.error("Erro ao curtir");
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  // Salvar mudanças nos likes (REMOVER - agora é no backend)
  // useEffect para localStorage foi removido

  return (
    <div className="min-h-screen bg-[#052C3B] py-4 px-3 sm:py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Mobile First */}
        <header className="text-center mb-8 sm:mb-12">
          {/* Container da Logo - Stack vertical no mobile */}
          <div className="flex flex-col items-center gap-4 mb-6 sm:flex-row sm:justify-center sm:gap-6 sm:mb-8">
            {/* Logo da pasta public */}
            <div className="relative">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20">
                <Image
                  src="/logo_MindBridge.jpeg"
                  alt="Portal de Bem-Estar Digital"
                  width={80}
                  height={80}
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </div>

            {/* Texto do Título */}
            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-white mb-2 sm:text-3xl lg:text-4xl">
                Portal de Bem-Estar Digital
              </h1>
              <p className="text-sm text-white max-w-md mx-auto sm:text-base sm:max-w-2xl">
                Espaço seguro para compartilhar experiências anônimas sobre
                saúde mental e uso de telas.
              </p>
            </div>
          </div>

          {/* Badges de Segurança - Empilhadas no mobile */}
          <div className="flex flex-col items-center gap-3 mt-4 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex flex-wrap justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm border border-gray-200 sm:rounded-xl sm:px-4 sm:py-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse sm:w-3 sm:h-3"></div>
                <span className="text-xs font-medium text-gray-700 sm:text-sm">
                  100% Anônimo
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-gray-300"></div>

              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-pulse sm:w-3 sm:h-3"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <span className="text-xs font-medium text-gray-700 sm:text-sm">
                  Ambiente Seguro
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-gray-300"></div>

              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 bg-purple-400 rounded-full animate-pulse sm:w-3 sm:h-3"
                  style={{ animationDelay: "1s" }}
                ></div>
                <span className="text-xs font-medium text-gray-700 sm:text-sm">
                  Sem Julgamentos
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Categorias - Grid responsivo */}
        <section className="mb-8 sm:mb-12">
          <h2 className="text-xl font-semibold text-white mb-4 text-center sm:text-2xl sm:mb-6">
            Escolha uma categoria
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 sm:gap-6">
            {categoriesData.map((category) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={category.title}
                  className={`
                    relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group
                    ${category.bgColor} border-2 ${category.borderColor} hover:scale-105
                  `}
                  onClick={() => setSelectedCategory(category.title)}
                >
                  <div className="p-6 text-center">
                    {/* Ícone com gradiente */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} text-white text-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent />
                    </div>

                    {/* Título */}
                    <h3 className="font-semibold text-gray-800 text-xs sm:text-sm mb-3 group-hover:text-gray-900 transition-colors">
                      {category.title}
                    </h3>

                    {/* Badge de seleção */}
                    {selectedCategory === category.title && (
                      <div className="absolute top-2 right-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full absolute top-0 right-0"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Divisor */}
        <div className="h-px bg-gray-300 my-6 sm:my-8"></div>

        {/* Formulário de Depoimento */}
        <section className="mb-8 sm:mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 sm:rounded-xl sm:p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 sm:text-2xl sm:mb-4">
              Compartilhe sua experiência (anonimamente)
            </h2>

            {/* Categoria Selecionada */}
            {selectedCategory && (
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200 sm:mb-6 sm:p-4">
                <span className="text-blue-700 font-medium text-sm sm:text-base">
                  {selectedCategory}
                </span>
              </div>
            )}

            <form onSubmit={handleTestimonialSubmit}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Como o uso de telas tem impactado seu bem-estar? Sua identidade está protegida."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm sm:px-4 sm:py-3 sm:text-base sm:rows-5"
                required
                disabled={submitting}
              />

              <div className="flex flex-col gap-3 mt-4 sm:flex-row sm:justify-between sm:items-center sm:mt-6">
                <button
                  type="submit"
                  disabled={!selectedCategory || !content.trim() || submitting}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium text-sm sm:px-8 sm:py-3 sm:text-base order-2 sm:order-1"
                >
                  {submitting ? "Enviando..." : "Enviar Anonimamente"}
                </button>

                {!selectedCategory && (
                  <p className="text-xs text-gray-500 text-center sm:text-sm sm:order-2">
                    Selecione uma categoria acima
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* Lista de Depoimentos */}
        <section className="bg-white rounded-lg shadow-lg p-6 sm:rounded-xl sm:p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 sm:text-2xl sm:mb-6">
            Depoimentos da Comunidade ({testimonials.length})
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-500 mt-4">Carregando depoimentos...</p>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <div className="text-gray-400 text-4xl mb-3 sm:text-6xl sm:mb-4">
                💬
              </div>
              <p className="text-gray-500 text-sm sm:text-lg">
                Nenhum depoimento ainda. Seja o primeiro a compartilhar!
              </p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="border-b border-gray-200 pb-4 last:border-b-0 sm:pb-6"
                >
                  <div className="flex flex-col gap-2 mb-3 sm:flex-row sm:justify-between sm:items-start">
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">
                      {testimonial.category}
                    </span>
                    <span className="text-xs text-gray-500 sm:text-sm">
                      {new Date(testimonial.createdAt).toLocaleDateString(
                        "pt-BR"
                      )}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-3 leading-relaxed text-sm sm:text-base sm:mb-4">
                    {testimonial.content}
                  </p>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 sm:text-sm">
                      Anônimo
                    </span>
                    <button
                      onClick={() => handleLike(testimonial.id)}
                      className="flex items-center space-x-1 px-2 py-1 rounded-full transition-colors text-xs sm:space-x-2 sm:px-3 sm:py-1 sm:text-sm bg-gray-100 text-gray-600 hover:bg-gray-200"
                    >
                      <span className="text-base sm:text-lg text-gray-400">
                        ❤️
                      </span>
                      <span className="font-medium">{testimonial.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center text-white text-xs sm:mt-12 sm:text-xs">
          <p>
            Este portal é dedicado ao bem-estar da comunidade estudantil. Todos
            os comentários são anônimos e moderados para garantir um ambiente
            acolhedor.
          </p>
          <p className="mt-1 sm:mt-2">
            © 2025 Portal de Saúde Mental e Bem-Estar Digital
          </p>
        </footer>
      </div>
    </div>
  );
}
