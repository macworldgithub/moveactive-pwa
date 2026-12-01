import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bookmark, Compass, Dumbbell, Heart, MapPin, Play, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { ASSETS, photo } from '../assets/images';
import type { MovementClass, PartnerStudio, UserTab } from '../types/demo';

const tabs = [
  ['explore', 'Discover', Compass],
  ['sessions', 'Move', Dumbbell],
  ['studios', 'Studios', MapPin],
  ['orders', 'Shop', ShoppingBag],
  ['you', 'You', UserRound],
] as const;

const products = [
  { id: 'pink-socks', name: 'Crew Grip Socks', variant: 'Sweetie Candy Pink', category: 'Grip socks', price: 22.95 },
  { id: 'donut-socks', name: 'Crew Grip Socks', variant: 'Donut Ice Blue', category: 'Grip socks', price: 22.95 },
  { id: 'yoga-mat', name: 'Microfibre Yoga Mat', variant: 'Check Espresso', category: 'Mats & towels', price: 109 },
  { id: 'reformer-mat', name: 'Microfibre Reformer Mat', variant: 'Check Powder Blue', category: 'Mats & towels', price: 79 },
  { id: 'grip-towel', name: 'Mat Grip Towel', variant: 'Polka Dot Navy', category: 'Mats & towels', price: 79 },
  { id: 'pilates-ball', name: 'Pilates Ball', variant: 'Cabernet', category: 'Equipment', price: 20 },
];
const locations = ['Prahran', 'South Yarra', 'Richmond', 'Fitzroy'];
const price = (amount: number) => '$' + amount.toFixed(2);

type Product = typeof products[number];
export type BagItem = Product & { size?: string };
type Detail = { kind: 'session'; item: MovementClass } | { kind: 'studio'; item: PartnerStudio } |
  { kind: 'product'; item: Product } | { kind: 'location' | 'bag' | 'saved' | 'plus' | 'map' | 'preferences' | 'instructor' };

interface Props {
  activeTab: UserTab;
  onSelectTab: (tab: UserTab) => void;
  partners: PartnerStudio[];
  classes: MovementClass[];
  demoSessionsCompleted: number;
  orderNames: string[];
  saved: string[];
  onToggleSaved: (id: string) => void;
  bag: BagItem[];
  onChangeBag: (bag: BagItem[]) => void;
  location: string;
  onChangeLocation: (location: string) => void;
  onCompleteSession: (classTitle: string) => void;
  onPlaceDemoOrder: (productName: string) => void;
}

export function UserView({ activeTab, onSelectTab, partners, classes, demoSessionsCompleted,
  orderNames, saved, onToggleSaved, bag, onChangeBag, location, onChangeLocation, onCompleteSession, onPlaceDemoOrder }: Props) {
  const [detail, setDetail] = useState<Detail | null>(null);
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [size, setSize] = useState('');
  const [movement, setMovement] = useState('All');
  const [category, setCategory] = useState('All');
  const [studioFilter, setStudioFilter] = useState('All');
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const published = classes.filter((item) => item.published);
  const approved = partners.filter((item) => item.status === 'approved');
  const homeSession = published[0];
  const matches = (value: string) => value.toLowerCase().includes(query.trim().toLowerCase());
  const filteredSessions = published.filter((item) =>
    matches(item.title + ' ' + item.studioName) && (!onlySaved || saved.includes(item.id)) &&
    (movement === 'All' || movement === item.modality || (movement === 'Plus' && item.premium) || (movement === 'Free' && !item.premium)));
  const filteredStudios = approved.filter((item) => matches(item.name + ' ' + item.location) && (studioFilter === 'All' || item.specialty.includes(studioFilter)));
  const filteredProducts = products.filter((item) => matches(item.name + ' ' + item.variant) && (category === 'All' || category === item.category));
  const logo = photo('moveactive-logo.png', '');

  useEffect(() => {
    if (detail && !dialog.current?.open) dialog.current?.showModal();
    if (!detail && dialog.current?.open) dialog.current.close();
  }, [detail]);

  const duration = detail?.kind === 'session' ? detail.item.durationMin * 60 : 0;
  useEffect(() => {
    if (!started || !duration || elapsed >= duration) return;
    const timer = window.setTimeout(() => setElapsed(elapsed + 1), 1000);
    return () => window.clearTimeout(timer);
  }, [started, elapsed, duration]);

  function go(tab: UserTab) {
    setDetail(null);
    if (tab !== activeTab) { setQuery(''); setOnlySaved(false); }
    onSelectTab(tab);
  }

  function show(next: Detail) {
    setSize('');
    setElapsed(0);
    setStarted(false);
    setCompleted(false);
    setDetail(next);
  }

  const navigation = (mobile: boolean) => (
    <nav className={mobile ? 'member-bottom-nav' : 'member-desktop-nav'} aria-label={mobile ? 'Mobile user navigation' : 'User navigation'}>
      {tabs.map(([id, label, Icon]) => (
        <button key={id} type="button" aria-current={activeTab === id ? 'page' : undefined} onClick={() => go(id)}>
          {mobile && <Icon size={21} strokeWidth={1.7} />}{label}
        </button>
      ))}
    </nav>
  );

  const heading = (eyebrow: string, title: string, copy?: string) => (
    <div className="member-heading"><p className="member-eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p>{copy}</p>}</div>
  );

  const pill = (label: string, action: () => void) => (
    <button type="button" className="member-primary" onClick={action}>{label}<ArrowUpRight size={17} /></button>
  );

  const filters = (labels: string[], selected: string, select: (label: string) => void, name: string) => (
    <div className="member-filters" aria-label={name}>
      {labels.map((label) => <button type="button" key={label} aria-pressed={selected === label} onClick={() => select(label)}>{label}</button>)}
    </div>
  );

  const search = (label: string) => <label className="member-search"><Search size={18} /><input type="search" aria-label={label} placeholder={label} value={query} onChange={(event) => setQuery(event.target.value)} /></label>;

  const save = (id: string, label: string) => (
    <button type="button" className="member-save" aria-label={(saved.includes(id) ? 'Unsave ' : 'Save ') + label}
      aria-pressed={saved.includes(id)} onClick={() => onToggleSaved(id)}>
      <Heart size={17} fill={saved.includes(id) ? 'currentColor' : 'none'} />
    </button>
  );

  const sessionCards = (items: MovementClass[]) => (
    <div className="member-grid member-session-grid">
      {items.map((item) => <article key={item.id} className="member-card">
        <div className="member-card-media">
          <button type="button" aria-label={item.title} onClick={() => show({ kind: 'session', item })}>
            <img src={item.image} alt="" loading="lazy" /><span className="member-play"><Play size={17} /></span>
          </button>
          <span className="member-image-tag">{item.premium ? 'PLUS' : 'FREE TO MOVE'}</span>
          <span className="member-duration">{item.durationMin} min</span>
          {save(item.id, item.title)}
        </div>
        <button type="button" className="member-card-body" onClick={() => show({ kind: 'session', item })}>
          <small>{item.modality} · {item.level}</small><h3>{item.title}</h3><span>With {item.studioName}</span>
        </button>
      </article>)}
    </div>
  );

  const studioCards = (items: PartnerStudio[]) => (
    <div className="member-grid member-studio-grid">
      {items.map((item) => <article key={item.id} className="member-card">
        <button type="button" className="member-studio-card" onClick={() => show({ kind: 'studio', item })}>
          <div className="member-card-media"><img src={item.image} alt="" loading="lazy" />
            {item.featured && <span className="member-image-tag">FEATURED PARTNER</span>}
          </div>
          <div className="member-card-body"><h3>{item.name}</h3><span><MapPin size={13} /> {item.location} · {item.location === 'Prahran' ? '1.2' : '2.4'} km</span><small>{item.specialty}</small></div>
        </button>
      </article>)}
    </div>
  );

  const productCards = (items: Product[]) => (
    <div className="member-grid member-product-grid">
      {items.map((item) => <article key={item.id} className="member-card">
        <div className="member-card-media">
          <button type="button" aria-label={item.name + ' ' + item.variant} onClick={() => show({ kind: 'product', item })}>
            <img src={photo(item.id + '.jpg', ASSETS.curatedStudio)} alt="" loading="lazy" />
          </button>
          {save(item.id, item.variant)}
        </div>
        <button type="button" className="member-card-body" onClick={() => show({ kind: 'product', item })}>
          <small>{item.category}</small><h3>{item.name}</h3><span>{item.variant}</span><strong>{price(item.price)}</strong>
        </button>
      </article>)}
    </div>
  );

  return <div className="member">
    <header className="member-header"><div>
      <button type="button" className="member-logo" aria-label="MoveActive home" onClick={() => go('explore')}>{logo ? <img src={logo} alt="MoveActive" /> : <><b>Move</b>Active</>}</button>
      {navigation(false)}
      <div className="member-header-actions">
        <button type="button" aria-label={'Shopping bag, ' + bag.length + ' items'} onClick={() => show({ kind: 'bag' })}><ShoppingBag size={21} />{bag.length > 0 && <span>{bag.length}</span>}</button>
        <button type="button" className="member-avatar" aria-label="Your account" onClick={() => go('you')}>A</button>
      </div>
    </div></header>

    <main className={'member-main member-page-' + activeTab} key={activeTab}>
      <p role="status" className="member-feedback">{feedback}</p>
      {activeTab === 'explore' && <>
        <div className="member-location"><span className="member-eyebrow">YOUR PILATES WORLD</span><span><MapPin size={13} /> {location}, Melbourne <button type="button" onClick={() => show({ kind: 'location' })}>Change</button></span></div>
        <section className="member-hero">
          <div className="member-hero-copy">
            {heading('A LITTLE MOVEMENT. A LOT OF YOU.', 'Find your feel-good move.', 'Good movement. Great people. Your favourite essentials. A Pilates world that feels like you.')}
            {pill('Find my next session', () => go('sessions'))}
          </div>
          <div className="member-hero-image"><img src={photo('reformer-class.jpg', ASSETS.studioReformer)} alt="Pilates movement on a reformer in a light-filled studio" /><span className="member-image-tag">YOUR TIME. YOUR PACE.</span>
            {homeSession && <button type="button" className="member-hero-session" onClick={() => show({ kind: 'session', item: homeSession })}><Play size={19} /><span><strong>{homeSession.title}</strong><small>{homeSession.durationMin} min · {homeSession.modality} with {homeSession.studioName}</small></span><ArrowUpRight size={17} /></button>}
          </div>
        </section>
        <div className="member-shortcuts">
          {([['studios', 'Find your space', 'Studios near you', MapPin], ['sessions', 'Move on your terms', 'At home or in the studio', Dumbbell], ['orders', 'Meet your essentials', 'The MoveActive edit', ShoppingBag]] as const).map(([id, title, copy, Icon]) =>
            <button type="button" key={id} onClick={() => go(id)}><Icon size={22} /><span><strong>{title}</strong><small>{copy}</small></span><ArrowUpRight size={17} /></button>)}
        </div>
        <div className="member-callout"><strong>A little more you.</strong>{pill('Make it mine', () => go('you'))}</div>
        <section className="member-section"><div className="member-section-heading"><div><p className="member-eyebrow">MAKE TIME FOR YOU</p><h2>Your next feel-good session.</h2></div>{pill('Explore movement', () => go('sessions'))}</div>{sessionCards(published.slice(0, 3))}</section>
        <section className="member-section"><div className="member-section-heading"><div><p className="member-eyebrow">LOCAL SPACES. GOOD PEOPLE.</p><h2>Find your kind of studio.</h2></div>{pill('Explore studios', () => go('studios'))}</div>{studioCards(approved.slice(0, 2))}</section>
        <section className="member-hero member-shop-feature"><img src={photo('essentials.jpg', ASSETS.curatedStudio)} alt="MoveActive studio essentials" /><div className="member-hero-copy"><p className="member-eyebrow">FROM YOUR FIRST CLASS TO YOUR FAVOURITE</p><h2>The little things that move with you.</h2><p>Meet the studio essentials that make every practice feel a little better.</p>{pill('Shop the studio edit', () => go('orders'))}</div></section>
      </>}
      {activeTab === 'sessions' && <>
        {heading('MOVE, YOUR WAY', 'A little time. All for you.', 'Curated Pilates sessions from people who know movement. Find the one that meets you where you are.')}
        <div className="member-tools">{search('Search sessions or instructors')}{filters(['All', 'Reformer', 'Mat Pilates', 'Free'], movement, setMovement, 'Filter movement')}</div>
        <div className="member-results"><span>{filteredSessions.length} sessions for your practice</span><button type="button" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}><Bookmark size={15} /> Saved sessions</button></div>
        {filteredSessions.length ? sessionCards(filteredSessions) : <p>No sessions match your filters.</p>}
        <div className="member-callout"><div><p className="member-eyebrow">MOVEACTIVE PLUS</p><h3>More ways to feel good.</h3></div>{pill('Explore Plus', () => show({ kind: 'plus' }))}</div>
      </>}
      {activeTab === 'studios' && <>
        {heading('YOUR NEXT HAPPY PLACE', 'Good movement starts here.', 'Find a welcoming studio, meet its instructors and explore the movement they love.')}
        <div className="member-tools">{search('Search studio or suburb')}{filters(['All', 'Reformer', 'Mat Pilates'], studioFilter, setStudioFilter, 'Filter studios')}</div>
        <div className="member-results"><span><MapPin size={14} /> Example distances from {location}</span><button type="button" onClick={() => show({ kind: 'map' })}><MapPin size={14} /> Explore map</button></div>
        {filteredStudios.length ? studioCards(filteredStudios) : <p>No studios match your filters.</p>}
      </>}
      {activeTab === 'orders' && <>
        <section className="member-hero member-shop-feature"><div className="member-hero-copy">{heading('THE MOVEACTIVE EDIT', 'Made for every move.', 'Studio favourites. Everyday essentials. A little personality for your practice.')}<span className="member-shop-note">Official product imagery · Demo prices in AUD</span></div><img src={photo('essentials.jpg', ASSETS.curatedStudio)} alt="MoveActive studio essentials collection" /></section>
        {search('Search your studio essentials')}
        <div className="member-shop-toolbar">{filters(['All', 'Grip socks', 'Mats & towels', 'Equipment'], category, setCategory, 'Filter products')}<button type="button" onClick={() => show({ kind: 'saved' })}><Heart size={16} /> My saved edit</button></div>
        {filteredProducts.length ? productCards(filteredProducts) : <p>No products match your filters.</p>}
      </>}
      {activeTab === 'you' && <>
        <div className="member-profile"><span aria-hidden="true">A</span>{heading('YOUR MOVEACTIVE', 'Good to see you, Amelia.', 'Your practice, your favourites, your little wins.')}</div>
        <div className="member-filters"><button type="button" onClick={() => show({ kind: 'preferences' })}>Edit preferences</button></div>
        <section className="member-wins"><h2>Your little wins.</h2><div><span><strong>{demoSessionsCompleted}</strong> sessions completed</span><span><strong>{saved.length}</strong> favourites saved</span></div></section>
        <section className="member-section"><h2>Your saved edit.</h2>{saved.length === 0 && <p className="member-empty">Tap a heart on a session or product to keep it here.</p>}{sessionCards(published.filter((item) => saved.includes(item.id)))}{productCards(products.filter((item) => saved.includes(item.id)))}</section>
        <section className="member-section"><h2>Your orders.</h2>{orderNames.length ? <ul>{orderNames.map((name, index) => <li key={index}>{name}</li>)}</ul> : <p className="member-empty">Your simulated orders will appear here. No real purchases are made.</p>}</section>
      </>}
    </main>

    <footer className="member-footer"><strong>MoveActive</strong><span>Good movement. Great company.</span><small>Interactive demonstration · Illustrative people, studios and prices · No live transactions</small></footer>
    {navigation(true)}

    <dialog ref={dialog} className="member-dialog" aria-labelledby="member-dialog-title" onClose={() => { if (!dialog.current?.open) setDetail(null); }} onClick={(event) => { if (event.target === event.currentTarget) setDetail(null); }}>
      {detail && <div className="member-dialog-body">
        <button type="button" className="member-close" aria-label="Close dialog" onClick={() => setDetail(null)}><X size={21} /></button>
        {detail.kind === 'session' && <>
          <div className="member-card-media">
            <img className="member-detail-image" src={detail.item.image} alt="" />
            <span className="member-image-tag">SIMULATED PLAYBACK · NO VIDEO STREAM</span>
            <button className="member-play member-dialog-play" type="button" aria-label={started ? 'Pause simulated session' : 'Play simulated session'} onClick={() => { if (elapsed === duration) setElapsed(0); setStarted(!started || elapsed === duration); }}>{started ? 'Ⅱ' : <Play size={17} />}</button>
          </div>
          <div className="member-progress"><progress value={elapsed} max={duration} aria-label="Demo playback progress" /><span>{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')} / {detail.item.durationMin}:00</span></div>
          <p className="member-eyebrow">{detail.item.modality} · {detail.item.level} · {detail.item.durationMin} min</p>
          <h2 id="member-dialog-title">{detail.item.title}</h2>
          <p>A little time to reconnect and find your strength.</p>
          <div className="member-filters"><button type="button" onClick={() => show({ kind: 'instructor' })}>{detail.item.studioName} · Affiliated instructor</button></div>
          {completed ? <p role="status">Session complete. Take a moment for yourself.</p> : pill('Complete demo session', () => {
            onCompleteSession(detail.item.title); setStarted(false); setCompleted(true); setFeedback('Demo session completed.');
          })}
          {!!detail.item.essentials?.length && <><h3>Shop the session.</h3><div className="member-filters">{detail.item.essentials.map((essential) => {
            const product = products.find((item) => item.variant === essential.variant);
            return product && <button type="button" key={product.id} onClick={() => show({ kind: 'product', item: product })}>{product.name} · {product.variant}</button>;
          })}</div></>}
        </>}
        {detail.kind === 'studio' && <><img className="member-detail-image" src={detail.item.image} alt="" /><h2 id="member-dialog-title">{detail.item.name}</h2><p>{detail.item.location}, Melbourne · {detail.item.specialty}</p><p>{detail.item.classesPerWeek} classes per week</p>{pill('Explore movement', () => go('sessions'))}</>}
        {detail.kind === 'product' && <>
          <img className="member-detail-image" src={photo(detail.item.id + '.jpg', ASSETS.curatedStudio)} alt="" />
          <p className="member-eyebrow">THE MOVEACTIVE EDIT · {detail.item.category}</p><h2 id="member-dialog-title">{detail.item.name}</h2>
          <p>{detail.item.variant} · {price(detail.item.price)} AUD</p>
          {detail.item.category === 'Grip socks' && <><p>Select your size</p>{filters(['XS', 'S', 'M', 'L'], size, setSize, 'Select your size')}</>}
          <button className="member-primary" type="button" disabled={detail.item.category === 'Grip socks' && !size} onClick={() => {
            onChangeBag([...bag, { ...detail.item, size: size || undefined }]); show({ kind: 'bag' });
          }}>{detail.item.category === 'Grip socks' && !size ? 'Choose a size to add' : 'Add to bag'}</button>
          <div className="member-filters"><button type="button" onClick={() => onToggleSaved(detail.item.id)}>{saved.includes(detail.item.id) ? 'Remove from saved' : 'Save for later'}</button></div>
          <details><summary>Fit &amp; care</summary><p>Follow the care instructions for your studio essentials. Product prices and availability are illustrative.</p></details>
        </>}
        {detail.kind === 'bag' && <><h2 id="member-dialog-title">Your shopping bag.</h2>{!bag.length ? <p>Your bag is empty.</p> : <>
          <ul className="member-bag">{bag.map((item, index) => <li key={index}><span><strong>{item.name}</strong><small>{item.variant}{item.size && ' · ' + item.size} · {price(item.price)}</small></span><button type="button" aria-label={'Remove ' + item.variant} onClick={() => onChangeBag(bag.filter((_, at) => at !== index))}><X size={17} /></button></li>)}</ul>
          <p>Total {price(bag.reduce((total, item) => total + item.price, 0))} · Demo only</p>
          {pill('Place demo order', () => { onPlaceDemoOrder(bag.map((item) => item.name + ' · ' + item.variant).join(', ')); onChangeBag([]); setDetail(null); setFeedback('Demo order placed.'); })}
        </>}</>}
        {detail.kind === 'location' && <><h2 id="member-dialog-title">Find your neighbourhood.</h2>{filters(locations, location, (next) => { onChangeLocation(next); setDetail(null); }, 'Choose location')}</>}
        {detail.kind === 'saved' && <><h2 id="member-dialog-title">Your saved edit.</h2>{products.some((item) => saved.includes(item.id)) ? productCards(products.filter((item) => saved.includes(item.id))) : <p>Save your favourite essentials to find them here.</p>}</>}
        {detail.kind === 'map' && <><h2 id="member-dialog-title">Studios near {location}.</h2><p>Explore the studios in this demo directory.</p>{studioCards(approved)}</>}
        {detail.kind === 'preferences' && <><h2 id="member-dialog-title">Edit preferences.</h2><p>Your neighbourhood</p>{filters(locations, location, onChangeLocation, 'Choose location')}{pill('Done', () => setDetail(null))}</>}
        {detail.kind === 'instructor' && <><h2 id="member-dialog-title">Meet your instructors.</h2><p>Mia Chen · Core Collective</p><p>Sophie James · Still Movement</p>{pill('Explore movement', () => go('sessions'))}</>}
        {detail.kind === 'plus' && <><h2 id="member-dialog-title">More ways to feel good.</h2><p>Explore the MoveActive Plus sessions in this interactive demo.</p>{pill('View Plus sessions', () => { setMovement('Plus'); go('sessions'); })}</>}
      </div>}
    </dialog>
  </div>;
}
