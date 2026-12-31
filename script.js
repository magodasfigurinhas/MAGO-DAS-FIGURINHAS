const packPage = document.querySelector('#pack-page');
const packDialogContent = document.querySelector('#pack-dialog-content');

const marqueeSet = document.querySelector('.marquee-set');
if (marqueeSet) {
  const duplicate = marqueeSet.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  document.querySelector('.marquee-track').appendChild(duplicate);
}

function choiceScreen(pack) {
  previewScreen(pack, true);
}

const packCovers = { 'Grimório Completo': 'pack-grimorio-hero.png', 'Responda e Reaja': 'pack-responda-e-reaja.png', 'Malícia': 'pack-malicia.png', 'Muito Eu': 'pack-muito-eu.png', 'Deboche': 'pack-deboche.png' };
function openCheckout(pack, type = 'Figurinhas normais') {
  const choice = `${pack.name} — ${type}, por R$ ${pack.price}`;
  window.open(`https://wa.me/5588993429711?text=${encodeURIComponent(`Olá! Quero comprar ${choice}.`)}`, '_blank', 'noopener');
}

function previewScreen(pack, showPackInfo = false) {
  const samples = ['😎', '😂', '😮', '🤭', '😈', '✨'];
  const debocheVideos = [{ file: 'GERAL_ACHOU_PAIA_FIG.mp4', title: 'GERAL ACHOU PAIA' }, { file: 'mimimi.mp4', title: 'MIMIMI' }, { file: 'NAO_SE_APROXIME.mp4', title: 'NÃO SE APROXIME' }, { file: 'NAO_SEI_E_NAO_QUERO_SABER.mp4', title: 'NÃO SEI E NÃO QUERO SABER' }, { file: 'QUE_CLOSE_ERRADO_MONA.png', title: 'QUE CLOSE ERRADO, MONA', image: true }, { file: 'TO_INDO_VIU.png', title: 'TÔ INDO, VIU', image: true }, { file: 'VOU_DORMIR_QUE_GANHO_MAIS.mp4', title: 'VOU DORMIR QUE GANHO MAIS' }];
  const maliciaVideos = [{ file: 'QUER_JOGAR_MINECRAFT.mp4', title: 'QUER JOGAR MINECRAFT?' }, { file: 'EU_SUA_BUNDA.mp4', title: 'EU, SUA BUNDA' }, { file: 'FAP_CANECA.mp4', title: 'FAP CANECA' }, { file: 'PARA_VC_MEU_PAU.mp4', title: 'PARA VOCÊ, MEU PAU' }, { file: 'PARA_VC_MINHA_BCT.mp4', title: 'PARA VOCÊ, MINHA BCT' }];
  const muitoEuVideos = [{ file: 'BATCARAIO.mp4', title: 'BATCARAIO' }, { file: 'MEUS%20PROBLEMAS.mp4', title: 'MEUS PROBLEMAS' }, { file: 'NAO_QUERO_TRABALHAR_LOOP.mp4', title: 'NÃO QUERO TRABALHAR' }];
  const respondaVideos = [{ file: 'KAKASHI_JOIA.mp4', title: 'KAKASHI JOIA' }, { file: 'que_chocante_fig.mp4', title: 'QUE CHOCANTE' }];
  const videoCard = (video, folder) => `<article><div class="preview-media"><video muted playsinline preload="auto" src="previews/${folder}/${video.file}"></video><span>PRÉVIA</span><button class="preview-play" type="button" aria-label="Reproduzir vídeo sem áudio">▶</button></div><p>${video.title}</p></article>`;
  const grimorioVideos = [
    ...debocheVideos.filter(video => !video.image).map(video => ({ ...video, folder: 'deboche' })),
    ...maliciaVideos.map(video => ({ ...video, folder: 'malicia' })),
    ...muitoEuVideos.map(video => ({ ...video, folder: 'muito-eu' })),
    ...respondaVideos.map(video => ({ ...video, folder: 'responda-e-reaja' }))
  ];
  const previewCards = pack.name === 'Deboche'
    ? debocheVideos.map(video => video.image ? `<article><div class="preview-media static-media"><img src="previews/deboche/${video.file}" alt="${video.title}"><span>PRÉVIA</span></div><p>${video.title}</p></article>` : videoCard(video, 'deboche')).join('')
    : pack.name === 'Malícia'
      ? maliciaVideos.map(video => videoCard(video, 'malicia')).join('')
      : pack.name === 'Muito Eu'
        ? muitoEuVideos.map(video => videoCard(video, 'muito-eu')).join('')
        : pack.name === 'Responda e Reaja'
          ? respondaVideos.map(video => videoCard(video, 'responda-e-reaja')).join('')
          : pack.name === 'Grimório Completo'
            ? grimorioVideos.map(video => videoCard(video, video.folder)).join('')
    : samples.map((sample, index) => `<article><div class="preview-media">${sample}<span>PRÉVIA</span></div><p>${pack.name} · prévia ${index + 1}</p></article>`).join('');
  const intro = showPackInfo ? `<section class="package-intro"><div class="package-mage"><img src="mage-hero.png" alt="Mago das Figurinhas"></div><div class="package-summary"><p class="choice-kicker">FIGURINHAS NORMAIS</p><h2>${pack.name}</h2><h3>${pack.count}</h3><p class="detail-sub">Um acervo mágico de figurinhas para você sempre ter a resposta certa, no momento certo.</p><div class="detail-price">R$ ${pack.price}</div><p class="detail-sub">Pagamento único · acesso vitalício · entrega no WhatsApp.</p><button class="dialog-action" data-buy-normal>QUERO ESTE PACOTE · R$ ${pack.price}</button></div></section><section class="preview-heading"><p class="choice-kicker">CONHEÇA O ACERVO</p><h2>Veja algumas prévias</h2><p class="dialog-count">Estas são algumas das figurinhas incluídas neste pacote.</p></section>` : `<p class="choice-kicker">ANTES DE ESCOLHER</p><h2>Prévias de ${pack.name}</h2><p class="dialog-count">Explore algumas figurinhas do pack. Depois, escolha sua versão.</p>`;
  packDialogContent.innerHTML = `<button class="page-back">← Voltar aos pacotes</button>${intro}<div class="preview-gallery">${previewCards}</div><section class="preview-version"><h3>Escolha sua versão</h3><div class="choice-list"><button class="choice-option" data-type="Figurinhas normais"><i>⌁</i><span><b>FIGURINHAS NORMAIS</b><small>${pack.count} · R$ ${pack.price}</small></span><em>›</em></button><button class="choice-option sound-soon" type="button" disabled><i>♬</i><span><b>FIGURINHAS NORMAIS + COM SOM</b><small>Em breve</small></span><em>—</em></button></div></section>`;
  packPage.classList.add('active');
  packDialogContent.querySelectorAll('.choice-option').forEach(button => button.addEventListener('click', () => { closePackPage(); openCheckout(pack, button.dataset.type); }));
  packDialogContent.querySelector('[data-buy-normal]')?.addEventListener('click', () => { closePackPage(); openCheckout(pack); });
}

function detailScreen(pack, type) {
  packDialogContent.innerHTML = `<button class="page-back">← Voltar aos pacotes</button><div class="detail-view"><div class="detail-symbol">✦</div><div><p class="detail-kicker">${type.toUpperCase()}</p><h2>${pack.name}</h2><h3>${pack.count}</h3><p class="detail-sub">Um acervo exclusivo de figurinhas para deixar suas conversas muito mais mágicas.</p><div class="detail-price">R$ ${pack.price}</div><p class="detail-sub">Acesso vitalício · entrega direta no WhatsApp.</p><button class="dialog-action">QUERO ESTE PACOTE · R$ ${pack.price}</button><button class="dialog-back">← Trocar categoria</button></div></div>`;
  packDialogContent.querySelector('.dialog-action').addEventListener('click', () => { closePackPage(); openCheckout(pack, type); });
  packDialogContent.querySelector('.dialog-back').addEventListener('click', () => choiceScreen(pack));
}

document.querySelectorAll('.magic-card').forEach(card => {
  const pack = { name: card.dataset.pack, count: card.dataset.count, price: card.dataset.price };
  const comingSoon = card.classList.contains('coming-pack');
  if (!comingSoon) card.addEventListener('click', () => choiceScreen(pack));
  if (!comingSoon) card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choiceScreen(pack); } });
  card.querySelector('.preview-button')?.addEventListener('click', event => { event.stopPropagation(); previewScreen(pack); });
});

document.querySelectorAll('.buy-pack, .open-checkout').forEach(button => button.addEventListener('click', () => { const pack = button.dataset.pack; const message = pack ? `Olá! Quero comprar ${pack}.` : 'Olá! Quero conhecer os packs de figurinhas.'; window.open(`https://wa.me/5588993429711?text=${encodeURIComponent(message)}`, '_blank', 'noopener'); }));
function closePackPage() { packPage.classList.remove('active'); document.querySelector('#packs').scrollIntoView({ behavior: 'instant' }); }
packDialogContent.addEventListener('click', event => { if (event.target.closest('.page-back')) closePackPage(); });
packDialogContent.addEventListener('click', event => {
  const media = event.target.closest('.preview-media');
  if (!media) return;
  const video = media.querySelector('video');
  if (!video) return;
  if (event.target.closest('.preview-play') || event.target === video) {
    if (video.paused) { video.play(); media.classList.add('playing'); } else { video.pause(); media.classList.remove('playing'); }
  }
});

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('.socials').forEach(group => {
  if (group.querySelector('.x-social-link')) return;
  const link = document.createElement('a');
  link.className = 'x-social-link';
  link.href = 'https://x.com/magodasfigs';
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'X (Twitter)');
  link.innerHTML = '<svg class="x-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4.2l3.1 4.3L16 4h3l-5.3 6.1L19.5 20h-4.2l-3.5-4.8L7.5 20h-3l5.7-6.6L5 4Z"/></svg>';
  group.appendChild(link);
});
