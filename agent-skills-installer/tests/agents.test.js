const test = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os');
const path = require('node:path');

const {
    agents,
    getAgent,
    resolveTarget,
    displayPath,
    targetsForScope,
    PROJECT_ROOT,
} = require('../lib/agents');

test('agents expone los 10 agentes soportados con rutas global y local', () => {
    // Verifica el contrato base usado por el instalador y la documentación.
    assert.equal(agents.length, 10);
    for (const agent of agents) {
        assert.ok(agent.id);
        assert.ok(agent.label);
        assert.ok(agent.global);
        assert.ok(agent.local);
    }
});

test('getAgent retorna el agente correcto o undefined', () => {
    // Comprueba búsqueda exitosa y caso inexistente.
    const agent = getAgent('opencode');
    assert.equal(agent.label, 'OpenCode');
    assert.equal(getAgent('unknown-agent'), undefined);
});

test('resolveTarget resuelve rutas globales y locales desde PROJECT_ROOT', () => {
    // Valida que local sea absoluta respecto a la raíz del proyecto y global se conserve absoluta.
    const agent = getAgent('claude');
    const localTarget = resolveTarget(agent, 'local');
    const globalTarget = resolveTarget(agent, 'global');
    assert.equal(localTarget, path.resolve(PROJECT_ROOT, agent.local));
    assert.equal(globalTarget, agent.global);
    assert.equal(PROJECT_ROOT, path.resolve(__dirname, '..', '..'));
});

test('displayPath usa tilde en global y prefijo relativo en local', () => {
    // Asegura representación legible para la consola.
    const agent = getAgent('codex');
    assert.equal(displayPath(agent, 'local'), './.codex/skills');
    assert.equal(displayPath(agent, 'global'), agent.global.replace(os.homedir(), '~'));
});

test('targetsForScope expande correctamente el alcance', () => {
    // Confirma el comportamiento de both como instalación dual.
    const agent = getAgent('cursor');
    assert.deepEqual(targetsForScope(agent, 'global'), ['global']);
    assert.deepEqual(targetsForScope(agent, 'local'), ['local']);
    assert.deepEqual(targetsForScope(agent, 'both'), ['global', 'local']);
});

test('antigravity usa las rutas global y local actualizadas', () => {
    // Verifica la alineación con la documentación oficial de Google Antigravity.
    const agent = getAgent('antigravity');
    assert.equal(agent.global, path.join(os.homedir(), '.gemini', 'config', 'skills'));
    assert.equal(agent.local, '.agents/skills');
    assert.equal(displayPath(agent, 'global'), path.join('~', '.gemini', 'config', 'skills'));
    assert.equal(displayPath(agent, 'local'), './.agents/skills');
});

test('general y codebuff comparten la convención ~/.agents/skills', () => {
    // Confirma que la ruta general y la de Codebuff coinciden en global y local.
    const general = getAgent('general');
    const codebuff = getAgent('codebuff');
    assert.equal(general.label, 'General Agents');
    assert.equal(general.global, path.join(os.homedir(), '.agents', 'skills'));
    assert.equal(general.local, '.agents/skills');
    assert.equal(displayPath(general, 'global'), path.join('~', '.agents', 'skills'));
    assert.equal(codebuff.label, 'Codebuff');
    assert.equal(codebuff.global, general.global);
    assert.equal(codebuff.local, general.local);
});
