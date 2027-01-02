import CookieNotice from "../components/CookieNotice";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PRIVACY_CONTACT, PRIVACY_META } from "../data/privacy";
import { openCookiePreferences } from "../lib/consent";
import "../styles/clh-tokens.css";

export default function Privacy() {
  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />

      <SiteHeader />

      <main id="conteudo" tabIndex={-1} className="clh-wrap clh-policy">
        <h1 className="clh-heading">Política de&nbsp;privacidade</h1>
        <p className="clh-note">
          Atualizada em <time dateTime={PRIVACY_META.updatedIso}>{PRIVACY_META.updatedLabel}</time>
        </p>
        <p className="clh-lead">
          Aqui está o que o site da Colorful Little Hands faz com os seus dados, em linguagem&nbsp;simples.
        </p>

        <h2>Quando você pede a amostra grátis</h2>
        <p>
          O formulário pede só o seu e-mail. Ele vai para o Brevo, o serviço de e-mail que usamos. O Brevo manda uma
          mensagem para você confirmar o endereço e, depois da confirmação, envia a amostra.
        </p>
        <p>
          Dicas e ofertas só chegam se você marcar essa opção no formulário. Para parar de receber, use o link de
          cancelar que vem no&nbsp;e-mail.
        </p>

        <h2>Cookies e medição de visitas</h2>
        <p>
          Se você aceitar os cookies, usamos o Google Analytics e o Pixel da Meta (empresa do Facebook e do Instagram).
          Eles mostram quais páginas foram abertas, os cliques nos botões de compra e os pedidos de amostra, e ajudam a
          medir nossos anúncios. O e-mail que você escreve no formulário não vai nessas&nbsp;medições.
        </p>
        <p>
          Se você recusar, ou não escolher, os dois não são carregados. O site e a compra funcionam do
          mesmo&nbsp;jeito.
        </p>
        <p>
          Sua escolha fica guardada no seu navegador por até 6 meses. Você pode mudar quando quiser. Se retirar o
          aceite, a medição para e os cookies dela são apagados deste&nbsp;site.
        </p>
        <p>
          Com ou sem aceite, o site soma totais por dia (visitas a cada página, pedidos de amostra e cliques em comprar,
          com o tipo de aparelho e o grupo de onde veio a visita, como Kwai ou Instagram), sem cookies e sem guardar nada
          que identifique&nbsp;você.
        </p>
        <button type="button" className="clh-btn clh-btn-secondary" onClick={openCookiePreferences}>
          Preferências de cookies
        </button>

        <p>
          Se você chegar por um link de campanha nosso, o nome da campanha (parâmetros “utm”) segue no endereço até a
          página de compra da Kiwify. Ele não identifica&nbsp;você.
        </p>

        <h2>Quando você compra</h2>
        <p>
          A compra é feita na página da Kiwify, que trata os dados do pagamento. Lá valem também as regras de
          privacidade&nbsp;dela.
        </p>
        <p>
          A Kiwify nos mostra os dados do pedido, como nome e e-mail, para entregar a compra e dar suporte. Não
          recebemos o número do seu&nbsp;cartão.
        </p>
        <p>
          A página de compra da Kiwify também usa o Pixel da Meta. A escolha de cookies que você faz aqui não vale
          para aquela&nbsp;página.
        </p>

        <h2>Hospedagem do site</h2>
        <p>
          O site fica hospedado na Cloudflare. Para mostrar as páginas e proteger o site, ela recebe dados técnicos do
          acesso, como o endereço IP e o tipo de navegador. Também usamos o Web Analytics da Cloudflare, que conta
          visitas sem usar&nbsp;cookies.
        </p>

        <h2>Dados fora do Brasil</h2>
        <p>As empresas citadas nesta página podem processar dados em outros&nbsp;países.</p>

        <h2>Crianças</h2>
        <p>
          Os desenhos são para crianças, mas o site é para adultos: são eles que pedem a amostra e fazem a compra. Não
          pedimos dados de&nbsp;crianças.
        </p>

        <h2>Seus direitos</h2>
        <p>Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para:</p>
        <ul>
          <li>saber se temos dados seus e ver quais são;</li>
          <li>corrigir dados errados ou desatualizados;</li>
          <li>apagar, bloquear ou tornar anônimos os dados, nos casos previstos na lei;</li>
          <li>levar seus dados para outro serviço;</li>
          <li>saber com quem os dados foram compartilhados;</li>
          <li>retirar um aceite que você deu, ou saber o que acontece se não aceitar.</li>
        </ul>
        <p>
          Para fazer um pedido, escreva para{" "}
          <a href={`mailto:${PRIVACY_CONTACT.email}`}>{PRIVACY_CONTACT.email}</a> ou mande uma mensagem direta no
          Instagram para <a href={PRIVACY_CONTACT.instagram.href}>{PRIVACY_CONTACT.instagram.label}</a>. Não envie documentos nem
          dados de pagamento pela&nbsp;mensagem.
        </p>
        <p>
          Você também pode reclamar para a ANPD, o órgão
          federal que cuida da proteção de dados, em <a href="https://www.gov.br/anpd/pt-br">gov.br/anpd</a>.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
