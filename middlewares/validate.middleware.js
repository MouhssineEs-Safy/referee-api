const validateArbitre = (req, res, next) => {
  const { nom, prenom, nationalite, confederation, categorie, experience, statut } = req.body;
  
  if (!nom || !prenom || !nationalite || !confederation || !categorie || experience === undefined || !statut) {
    return res.status(400).json({ error: "All fields are required for Arbitre" });
  }

  const validConfederations = ["UEFA", "CAF", "AFC", "CONMEBOL", "CONCACAF", "OFC"];
  if (!validConfederations.includes(confederation)) {
    return res.status(400).json({ error: "Invalid confederation" });
  }

  const validCategories = ["Central", "Assistant", "Fourth", "VAR", "AVAR"];
  if (!validCategories.includes(categorie)) {
    return res.status(400).json({ error: "Invalid categorie" });
  }

  const validStatus = ["actif", "suspendu", "blesse", "retraite"];
  if (!validStatus.includes(statut)) {
    return res.status(400).json({ error: "Invalid statut" });
  }

  next();
};

const validateMatch = (req, res, next) => {
  const { equipeDomicile, equipeExterieur, stade, villeHote, dateMatch, phase } = req.body;

  if (!equipeDomicile || !equipeExterieur || !stade || !villeHote || !dateMatch || !phase) {
    return res.status(400).json({ error: "All fields are required for Match" });
  }

  const validPhases = ["Groupes", "8e", "4e", "demi", "finale"];
  if (!validPhases.includes(phase)) {
    return res.status(400).json({ error: "Invalid phase" });
  }

  next();
};

const validateAffectation = (req, res, next) => {
  const { arbitreId, matchId, role } = req.body;

  if (!arbitreId || !matchId || !role) {
    return res.status(400).json({ error: "arbitreId, matchId and role are required for Affectation" });
  }

  const validRoles = ["central", "assistant", "VAR", "AVAR", "4e"];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  next();
};

module.exports = {
  validateArbitre,
  validateMatch,
  validateAffectation,
};
