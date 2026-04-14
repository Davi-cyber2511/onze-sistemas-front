import React, { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const HomePage: React.FC = () => {
  const whatsappNumber = "5511999340138";
  const whatsappMessage = encodeURIComponent(
    "Olá! Vim pelo site da Onze Sistemas e gostaria de saber mais."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const [contato, setContato] = useState({ nome: "", email: "", mensagem: "" });
  const [contatoStatus, setContatoStatus] = useState<"idle" | "ok" | "erro">("idle");

  const handleContato = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/contato`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contato),
      });
      if (res.ok) {
        setContatoStatus("ok");
        setContato({ nome: "", email: "", mensagem: "" });
      } else {
        setContatoStatus("erro");
      }
    } catch {
      setContatoStatus("erro");
    }
  };

  return (
    <div
      style={{
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
        color: "#111827",
      }}
    >
      {/* ===================== HEADER ===================== */}
      <header
        style={{
          backgroundColor: "white",
          borderBottom: "1px solid #e5e7eb",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            padding: "0.75rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "8px",
                backgroundColor: "#111827",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 800,
                fontSize: "1.1rem",
                letterSpacing: "-1px",
              }}
            >
              11
            </div>
            <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "#111827" }}>
              Onze Sistemas
            </span>
          </div>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              fontSize: "0.9rem",
            }}
          >
            <a href="#solucoes" style={{ color: "#4b5563", textDecoration: "none" }}>
              Soluções
            </a>
            <a href="#sobre" style={{ color: "#4b5563", textDecoration: "none" }}>
              Sobre
            </a>
            <a href="#contato" style={{ color: "#4b5563", textDecoration: "none" }}>
              Contato
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.45rem 1.1rem",
                borderRadius: "999px",
                backgroundColor: "#25d366",
                color: "white",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.85rem",
              }}
            >
              💬 WhatsApp
            </a>
          </nav>
        </div>
      </header>

      {/* ===================== HERO ===================== */}
      <section
        style={{
          background: "linear-gradient(135deg, #111827 0%, #1e3a5f 100%)",
          color: "white",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "#93c5fd",
              fontSize: "0.8rem",
              fontWeight: 600,
              padding: "0.3rem 0.9rem",
              borderRadius: "999px",
              marginBottom: "1rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Tecnologia que resolve
          </span>

          <h1
            style={{
              fontSize: "2.5rem",
              lineHeight: 1.2,
              marginBottom: "1rem",
              fontWeight: 800,
            }}
          >
            Sistemas feitos para o <br />
            <span style={{ color: "#60a5fa" }}>seu negócio crescer</span>
          </h1>

          <p
            style={{
              fontSize: "1.05rem",
              color: "#cbd5e1",
              marginBottom: "2rem",
              lineHeight: 1.6,
            }}
          >
            A Onze Sistemas desenvolve soluções web personalizadas — do controle
            financeiro às automações e aplicativos que sua empresa precisa.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.75rem 2rem",
                borderRadius: "999px",
                backgroundColor: "#25d366",
                color: "white",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "1rem",
              }}
            >
              💬 Falar no WhatsApp
            </a>
            <a
              href="#solucoes"
              style={{
                padding: "0.75rem 2rem",
                borderRadius: "999px",
                border: "2px solid rgba(255,255,255,0.3)",
                color: "white",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Ver soluções
            </a>
          </div>
        </div>
      </section>

      {/* ===================== SOLUÇÕES ===================== */}
      <section id="solucoes" style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "1.6rem",
              fontWeight: 700,
              marginBottom: "0.5rem",
              textAlign: "center",
            }}
          >
            O que desenvolvemos
          </h2>
          <p
            style={{
              color: "#6b7280",
              textAlign: "center",
              marginBottom: "2.5rem",
              fontSize: "0.95rem",
            }}
          >
            Desenvolvemos sistemas web, automações e aplicativos sob medida para a sua empresa.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                icon: "💻",
                title: "Sistemas Web",
                desc: "Desenvolvemos qualquer sistema web sob medida, do zero, pensado nas necessidades reais do seu negócio.",
              },
              {
                icon: "📊",
                title: "Gestão e Controle",
                desc: "Automatize processos, controle dados e tome decisões com informações em tempo real.",
              },
              {
                icon: "🔗",
                title: "Integrações",
                desc: "Conectamos seu sistema a outras plataformas, APIs e ferramentas que sua empresa já usa.",
              },
              {
                icon: "🌐",
                title: "Presença Digital",
                desc: "Sites institucionais e landing pages com design profissional, responsivo e foco em conversão.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: "white",
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  padding: "1.25rem",
                  transition: "box-shadow 0.2s",
                }}
              >
                <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    marginBottom: "0.4rem",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "#4b5563", lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== SOBRE ===================== */}
      <section
        id="sobre"
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "4rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1rem" }}>
            Sobre a Onze Sistemas
          </h2>
          <p
            style={{
              color: "#cbd5e1",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              marginBottom: "1rem",
            }}
          >
            Somos uma empresa de desenvolvimento de software focada em criar
            soluções simples e eficientes para pequenas e médias empresas. Cada
            sistema é construído do zero, pensado nas necessidades reais do
            cliente, com tecnologia moderna e suporte próximo.
          </p>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            Foco em resultados, prazos cumpridos e sistemas que realmente ajudam no dia a dia.
          </p>
        </div>
      </section>

      {/* ===================== CONTATO ===================== */}
      <section id="contato" style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.75rem" }}>
            Vamos conversar?
          </h2>
          <p
            style={{
              color: "#6b7280",
              fontSize: "0.95rem",
              marginBottom: "2rem",
              lineHeight: 1.6,
            }}
          >
            Preencha o formulário abaixo e entraremos em contato em breve.
          </p>

          <form
            onSubmit={handleContato}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              textAlign: "left",
            }}
          >
            <input
              type="text"
              required
              placeholder="Seu nome"
              value={contato.nome}
              onChange={(e) => setContato({ ...contato, nome: e.target.value })}
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
            <input
              type="email"
              required
              placeholder="Seu e-mail"
              value={contato.email}
              onChange={(e) => setContato({ ...contato, email: e.target.value })}
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
            <textarea
              required
              placeholder="Como podemos ajudar sua empresa?"
              rows={4}
              value={contato.mensagem}
              onChange={(e) => setContato({ ...contato, mensagem: e.target.value })}
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "0.95rem",
                outline: "none",
                resize: "vertical",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "0.85rem",
                borderRadius: "999px",
                backgroundColor: "#111827",
                color: "white",
                border: "none",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
              }}
            >
              Enviar mensagem
            </button>
          </form>

          {contatoStatus === "ok" && (
            <p style={{ color: "#16a34a", marginTop: "1rem", fontSize: "0.9rem" }}>
              ✅ Mensagem enviada! Em breve entraremos em contato.
            </p>
          )}
          {contatoStatus === "erro" && (
            <p style={{ color: "#dc2626", marginTop: "1rem", fontSize: "0.9rem" }}>
              ❌ Algo deu errado. Tente pelo WhatsApp.
            </p>
          )}

          <div style={{ marginTop: "2rem" }}>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "0.85rem 2.5rem",
                borderRadius: "999px",
                backgroundColor: "#25d366",
                color: "white",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
            >
              💬 Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "1rem 1.5rem",
          textAlign: "center",
          fontSize: "0.8rem",
          color: "#9ca3af",
        }}
      >
        © {new Date().getFullYear()} Onze Sistemas · Todos os direitos reservados
      </footer>
    </div>
  );
};

export default HomePage;