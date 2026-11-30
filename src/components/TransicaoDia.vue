<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { animar, contar, movimentoReduzido } from '../utils/movimento';

const props = defineProps({
  tipo: { type: String, default: 'inicio' },
  dia: { type: Object, default: () => ({}) },
  aprendizados: { type: Array, default: () => [] },
  servicos: { type: Number, default: 0 },
  ultimoDia: { type: Boolean, default: false },
  temExtra: { type: Boolean, default: false },
  ativo: { type: Boolean, default: true }
});
const emit = defineEmits(['continuar', 'secundaria', 'percepcao']);

const FAIXAS = { inicio: [360, 480], almoco: [720, 810], fim: [1020, 1080] };
const INICIAL = {
  inicio: { noite: 1, amanhecer: 0, dia: 0, entardecer: 0, estrelas: 1, luzes: 0.9 },
  almoco: { noite: 0, amanhecer: 0, dia: 1, entardecer: 0, estrelas: 0, luzes: 0 },
  fim: { noite: 0, amanhecer: 0, dia: 1, entardecer: 0, estrelas: 0, luzes: 0 }
};

const estrelas = Array.from({ length: 28 }, () => ({ x: Math.random() * 100, y: Math.random() * 55 }));
const predios = Array.from({ length: 18 }, () => ({ l: 46 + Math.random() * 46, a: 70 + Math.random() * 130 }));

const ceuNoite = ref(null);
const ceuAmanhecer = ref(null);
const ceuDia = ref(null);
const ceuEntardecer = ref(null);
const solEl = ref(null);
const luaEl = ref(null);
const estrelasEl = ref(null);
const cidadeEl = ref(null);

const indiceFala = ref(0);
const textoMostrado = ref('');
const digitando = ref(false);
const minutos = ref(FAIXAS[props.tipo][0]);
const respondida = ref('');

let intervalo = null;
let temporizadorAvanco = null;

const inicial = computed(() => INICIAL[props.tipo]);
const falas = computed(() => {
  if (props.tipo === 'almoco') return [props.dia.almoco];
  if (props.tipo === 'fim') return props.dia.fechamento;
  return props.dia.abertura;
});
const falaAtual = computed(() => falas.value[indiceFala.value]);
const ultimaFala = computed(() => indiceFala.value >= falas.value.length - 1);
const mostrarPergunta = computed(
  () => props.tipo === 'inicio' && Boolean(props.dia.pergunta) && indiceFala.value === 0
);
const kicker = computed(() => ({
  inicio: props.dia.semana,
  almoco: 'Intervalo',
  fim: 'Fim do expediente'
}[props.tipo]));
const titulo = computed(() => ({
  inicio: `Dia ${props.dia.numero}`,
  almoco: 'Hora do almoço',
  fim: `Fim do Dia ${props.dia.numero}`
}[props.tipo]));
const subtitulo = computed(() => (props.tipo === 'inicio' ? props.dia.titulo : ''));
const relogio = computed(() => {
  const total = Math.round(minutos.value);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
});
const rotuloPrimario = computed(() => {
  if (!ultimaFala.value) return 'Continuar (Enter)';
  if (props.tipo === 'inicio') return 'Começar o dia (Enter)';
  if (props.tipo === 'almoco') return 'Voltar ao trabalho (Enter)';
  return props.ultimoDia ? 'Voltar ao menu (Enter)' : `Ir para o Dia ${props.dia.numero + 1} (Enter)`;
});
const inicialFalante = computed(() => (falaAtual.value ? falaAtual.value.falante[0] : ''));

const pararDigitacao = () => {
  if (intervalo) {
    clearInterval(intervalo);
    intervalo = null;
  }
  digitando.value = false;
};

const digitar = (texto) => {
  pararDigitacao();
  if (movimentoReduzido()) {
    textoMostrado.value = texto;
    return;
  }
  textoMostrado.value = '';
  digitando.value = true;
  let escritos = 0;
  intervalo = setInterval(() => {
    escritos += 1;
    textoMostrado.value = texto.slice(0, escritos);
    if (escritos >= texto.length) pararDigitacao();
  }, 22);
};

const mostrarFala = () => {
  if (falaAtual.value) digitar(falaAtual.value.texto);
};

const proximo = () => {
  if (digitando.value) {
    pararDigitacao();
    textoMostrado.value = falaAtual.value.texto;
    return;
  }
  if (!ultimaFala.value) {
    indiceFala.value += 1;
    mostrarFala();
    return;
  }
  emit('continuar');
};

const responder = (valor) => {
  if (respondida.value) return;
  respondida.value = valor;
  emit('percepcao', valor);
  temporizadorAvanco = setTimeout(() => {
    if (!ultimaFala.value) {
      indiceFala.value += 1;
      mostrarFala();
    }
  }, 450);
};

const posicionar = (el, y, opacidade) => {
  el.style.transform = `translateY(${y}px)`;
  el.style.opacity = opacidade;
};

const aplicarEstadoFinal = (altura) => {
  const [, ate] = FAIXAS[props.tipo];
  minutos.value = ate;
  if (props.tipo === 'inicio') {
    ceuNoite.value.style.opacity = 0;
    ceuDia.value.style.opacity = 1;
    estrelasEl.value.style.opacity = 0;
    posicionar(solEl.value, altura * 0.14, 1);
    posicionar(luaEl.value, altura * 0.5, 0);
  } else if (props.tipo === 'almoco') {
    posicionar(solEl.value, altura * 0.1, 1);
    posicionar(luaEl.value, altura * 0.5, 0);
  } else {
    ceuDia.value.style.opacity = 0;
    ceuEntardecer.value.style.opacity = 1;
    ceuNoite.value.style.opacity = 1;
    posicionar(solEl.value, altura * 0.66, 0);
    posicionar(luaEl.value, altura * 0.12, 1);
    [...estrelasEl.value.children].forEach((el) => { el.style.opacity = 1; });
    [...cidadeEl.value.querySelectorAll('.td__luz')].forEach((el) => { el.style.opacity = 0.9; });
  }
};

const iniciarCenario = () => {
  const [de, ate] = FAIXAS[props.tipo];
  const altura = window.innerHeight;
  const estrelasItens = [...estrelasEl.value.children];
  const luzes = [...cidadeEl.value.querySelectorAll('.td__luz')];

  if (movimentoReduzido()) {
    aplicarEstadoFinal(altura);
    return;
  }

  if (props.tipo === 'inicio') {
    posicionar(solEl.value, altura * 0.5, 0);
    posicionar(luaEl.value, altura * 0.5, 0);
    animar(ceuNoite.value, { opacity: [1, 0], duration: 2600, delay: 300, ease: 'inOutQuad' });
    animar(ceuAmanhecer.value, {
      opacity: [{ to: 1, duration: 1400 }, { to: 0, duration: 1200 }],
      delay: 300,
      ease: 'inOutQuad'
    });
    animar(ceuDia.value, { opacity: [0, 1], duration: 1800, delay: 1500, ease: 'inOutQuad' });
    animar(estrelasItens, { opacity: [1, 0], duration: 1600, delay: 300 });
    animar(luzes, { opacity: [0.9, 0], duration: 1600, delay: 1400 });
    animar(solEl.value, { y: [altura * 0.5, altura * 0.14], opacity: [0, 1], duration: 2800, delay: 300, ease: 'outQuad' });
    contar(ate - de, 2600, (v) => { minutos.value = de + v; }, 300);
    return;
  }

  if (props.tipo === 'almoco') {
    posicionar(solEl.value, altura * 0.1, 1);
    posicionar(luaEl.value, altura * 0.5, 0);
    contar(ate - de, 1600, (v) => { minutos.value = de + v; }, 200);
    return;
  }

  posicionar(solEl.value, altura * 0.14, 1);
  posicionar(luaEl.value, altura * 0.5, 0);
  animar(ceuDia.value, { opacity: [1, 0], duration: 2400, delay: 200, ease: 'inOutQuad' });
  animar(ceuEntardecer.value, { opacity: [0, 1], duration: 1800, delay: 200, ease: 'inOutQuad' });
  animar(ceuNoite.value, { opacity: [0, 1], duration: 2200, delay: 1800, ease: 'inOutQuad' });
  animar(solEl.value, { y: [altura * 0.14, altura * 0.66], duration: 2800, delay: 200, ease: 'inQuad' });
  animar(solEl.value, { opacity: [1, 0], duration: 600, delay: 2400 });
  animar(luaEl.value, { y: [altura * 0.5, altura * 0.12], opacity: [0, 1], duration: 2400, delay: 2000, ease: 'outQuad' });
  animar(estrelasItens, { opacity: [0, 1], duration: 600, delay: (el, i) => 2200 + i * 30 });
  animar(luzes, { opacity: [0, 0.9], duration: 500, delay: (el, i) => 1600 + i * 80 });
  contar(ate - de, 3000, (v) => { minutos.value = de + v; }, 200);
};

const aoTecla = (e) => {
  if (!props.ativo || e.key !== 'Enter' || e.repeat) return;
  e.preventDefault();
  proximo();
};

onMounted(() => {
  window.addEventListener('keydown', aoTecla);
  iniciarCenario();
  mostrarFala();
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', aoTecla);
  pararDigitacao();
  clearTimeout(temporizadorAvanco);
});
</script>

<template>
  <div class="td" role="dialog" aria-modal="true" :aria-label="titulo">
    <div ref="ceuDia" class="td__ceu td__ceu--dia" :style="{ opacity: inicial.dia }"></div>
    <div ref="ceuAmanhecer" class="td__ceu td__ceu--amanhecer" :style="{ opacity: inicial.amanhecer }"></div>
    <div ref="ceuEntardecer" class="td__ceu td__ceu--entardecer" :style="{ opacity: inicial.entardecer }"></div>
    <div ref="ceuNoite" class="td__ceu td__ceu--noite" :style="{ opacity: inicial.noite }"></div>

    <div ref="estrelasEl" class="td__estrelas" aria-hidden="true">
      <i
        v-for="(e, i) in estrelas"
        :key="i"
        class="td__estrela"
        :style="{ left: e.x + '%', top: e.y + '%', opacity: inicial.estrelas }"
      ></i>
    </div>

    <div ref="solEl" class="td__astro td__sol" aria-hidden="true"></div>
    <div ref="luaEl" class="td__astro td__lua" aria-hidden="true"></div>

    <div ref="cidadeEl" class="td__cidade" aria-hidden="true">
      <span v-for="(p, i) in predios" :key="i" class="td__predio" :style="{ width: p.l + 'px', height: p.a + 'px' }">
        <i class="td__luz" :style="{ opacity: inicial.luzes }"></i>
      </span>
    </div>

    <div class="td__conteudo">
      <p class="td__kicker">{{ kicker }}</p>
      <h2 class="td__titulo">{{ titulo }}</h2>
      <p v-if="subtitulo" class="td__subtitulo">{{ subtitulo }}</p>
      <p class="td__relogio" role="timer">{{ relogio }}</p>

      <div v-if="falaAtual" class="td__fala">
        <span class="td__avatar" aria-hidden="true">{{ inicialFalante }}</span>
        <div>
          <strong class="td__falante">{{ falaAtual.falante }}</strong>
          <p class="td__texto">{{ textoMostrado }}</p>
        </div>
      </div>

      <div v-if="mostrarPergunta" class="td__pergunta">
        <span class="td__pergunta-texto">{{ dia.pergunta.texto }}</span>
        <div class="td__chips">
          <button
            v-for="opcao in dia.pergunta.opcoes"
            :key="opcao"
            class="td__chip"
            :class="{ 'td__chip--ativo': respondida === opcao }"
            :disabled="Boolean(respondida) && respondida !== opcao"
            @click="responder(opcao)"
          >{{ opcao }}</button>
        </div>
      </div>

      <div v-if="tipo === 'fim'" class="td__resumo">
        <p class="td__resumo-titulo">{{ servicos }} serviços concluídos hoje</p>
        <ul class="td__lista">
          <li v-for="(a, i) in aprendizados" :key="i">{{ a }}</li>
        </ul>
        <p v-if="ultimaFala && ultimoDia && dia.continua" class="td__continua">{{ dia.continua }}</p>
      </div>

      <div class="td__acoes">
        <button class="td__btn" autofocus @click="proximo">{{ rotuloPrimario }}</button>
        <button v-if="tipo === 'fim' && ultimaFala && temExtra" class="td__btn td__btn--sec" @click="emit('secundaria')">
          Hora extra: Teste seu conhecimento
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.td {
  position: fixed;
  inset: 0;
  z-index: 57;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #050a18;
}

.td__ceu { position: absolute; inset: 0; }
.td__ceu--dia { background: linear-gradient(180deg, #3a86c8 0%, #a8d8f0 100%); }
.td__ceu--amanhecer { background: linear-gradient(180deg, #2b3a67 0%, #ff9f6b 70%, #ffd29c 100%); }
.td__ceu--entardecer { background: linear-gradient(180deg, #2a1f4d 0%, #c2455a 60%, #ff9f43 100%); }
.td__ceu--noite { background: linear-gradient(180deg, #050a18 0%, #14264a 100%); }

.td__estrelas { position: absolute; inset: 0; }
.td__estrela { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff; }

.td__astro { position: absolute; left: calc(50% - 45px); top: 0; border-radius: 50%; }
.td__sol {
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, #fff3b0 0%, #ffd166 60%, #ffb347 100%);
  box-shadow: 0 0 80px 24px rgba(255, 209, 102, 0.45);
}
.td__lua {
  left: calc(50% + 120px);
  width: 64px;
  height: 64px;
  background: #e8eef7;
  box-shadow: inset -14px -6px 0 #c3cee0, 0 0 40px 8px rgba(200, 220, 255, 0.25);
}

.td__cidade {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 4px;
}
.td__predio { position: relative; background: #0a1220; border-radius: 3px 3px 0 0; overflow: hidden; }
.td__luz {
  position: absolute;
  inset: 8px 6px;
  background-image: radial-gradient(circle, #ffd166 1.6px, transparent 2.4px);
  background-size: 12px 15px;
}

.td__conteudo {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: min(580px, 92vw);
  max-height: 88vh;
  margin-bottom: 40px;
  padding: 24px 26px;
  overflow-y: auto;
  text-align: center;
  background: rgba(8, 12, 20, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  backdrop-filter: blur(8px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}
.td__kicker { margin: 0; color: var(--destaque); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
.td__titulo { margin: 0; font-size: clamp(1.8rem, 5vw, 2.6rem); letter-spacing: -0.02em; }
.td__subtitulo { margin: 0; color: var(--texto-suave); }
.td__relogio { margin: 0; font-family: var(--fonte-codigo); font-size: 2.8rem; font-weight: 700; color: #ffd166; }

.td__fala {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  text-align: left;
  background: #14202e;
  border-left: 4px solid var(--destaque);
  border-radius: 8px;
}
.td__avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--destaque);
  color: #06212b;
  font-weight: 800;
}
.td__falante { color: var(--destaque); font-size: 0.85rem; }
.td__texto { margin: 2px 0 0; min-height: 3em; line-height: 1.5; }

.td__pergunta { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.td__pergunta-texto { color: var(--texto-suave); font-size: 0.9rem; }
.td__chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.td__chip {
  padding: 8px 18px;
  border: 1px solid #3a4b5e;
  border-radius: 999px;
  background: transparent;
  color: var(--texto);
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.td__chip:hover:not(:disabled) { border-color: var(--destaque); }
.td__chip--ativo { background: var(--destaque); border-color: var(--destaque); color: #06212b; }
.td__chip:disabled { opacity: 0.35; cursor: default; }

.td__resumo { width: 100%; text-align: left; }
.td__resumo-titulo { margin: 0 0 6px; color: var(--ok); font-weight: 700; }
.td__lista { margin: 0; padding-left: 18px; color: var(--texto-suave); font-size: 0.85rem; line-height: 1.45; }
.td__lista li { margin-bottom: 4px; }
.td__continua { margin: 10px 0 0; color: #ffd166; font-weight: 700; text-align: center; }

.td__acoes { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 4px; }
.td__btn {
  padding: 12px 28px;
  border: 0;
  border-radius: 10px;
  background: var(--ok);
  color: #06210f;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease;
}
.td__btn:hover { transform: translateY(-2px); filter: brightness(1.08); }
.td__btn--sec { background: transparent; border: 1px solid #ff6b6b; color: #ff8a8a; }
</style>
