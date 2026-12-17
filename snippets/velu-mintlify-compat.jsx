import React from 'react';
export function Tabs({ children, defaultIndex = 0 }) {
  const tabs = React.Children.toArray(children).filter(React.isValidElement);
  const [active, setActive] = React.useState(defaultIndex);
  const id = React.useId();
  return <div data-component="tabs">
    <div role="tablist" style={{display:'flex',gap:'1rem',borderBottom:'1px solid var(--border-color)'}}>
      {tabs.map((tab, i) => <button key={i} type="button" role="tab" id={id+'-tab-'+i}
        aria-controls={id+'-panel-'+i} aria-selected={active === i} tabIndex={active === i ? 0 : -1}
        onClick={() => setActive(i)} onKeyDown={event => {
          const next = event.key === 'ArrowRight' ? (i+1)%tabs.length : event.key === 'ArrowLeft' ? (i+tabs.length-1)%tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 : null;
          if (next !== null) { event.preventDefault(); setActive(next); document.getElementById(id+'-tab-'+next)?.focus(); }
        }} style={{padding:'.75rem',fontWeight:active === i ? 700 : 400}}>{tab.props.title || 'Tab '+(i+1)}</button>)}
    </div>
    {tabs.map((tab, i) => <div key={i} role="tabpanel" className="velu-flow" id={id+'-panel-'+i} aria-labelledby={id+'-tab-'+i} hidden={active !== i}>{tab}</div>)}
  </div>;
}
export function Tab({children}) { return <>{children}</>; }
export function Frame({children,caption,className='',style}) {
  return <figure data-component="frame" className={('velu-flow '+className).trim()} style={{padding:'1rem',border:'1px solid var(--border-color)',borderRadius:'.75rem',...style}}>{children}{caption && <figcaption>{caption}</figcaption>}</figure>;
}
export function Tooltip({children,tip}) { return <span title={typeof tip === 'string' ? tip : undefined} data-component="tooltip">{children}</span>; }
export function Badge({children,color,className=''}) { return <span data-component="badge" className={className} style={{border:'1px solid currentColor',borderRadius:'1rem',padding:'.1rem .5rem',color}}>{children}</span>; }
export function Button({children,href,variant,size,icon,iconType,...props}) { return href ? <a href={href} {...props}>{children}</a> : <button type="button" {...props}>{children}</button>; }
export function Panel({children}) { return <aside data-component="panel" className="velu-flow">{children}</aside>; }
