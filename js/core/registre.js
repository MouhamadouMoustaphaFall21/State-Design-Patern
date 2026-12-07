// Registre des états : une seule instance par classe (E.Monte, E.Surcharge…).
const E={};[Immobile,Monte,Descend,PortesOuvertes,PortesFermees,Surcharge,HorsService].forEach(c=>E[c.name]=new c);
