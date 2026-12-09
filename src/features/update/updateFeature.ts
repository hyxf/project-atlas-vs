import * as vscode from 'vscode';

/** Loads the ESM update package and configures it for Project Atlas. */
export async function activateUpdateFeature(context: vscode.ExtensionContext): Promise<void> {
    const { activateUpdateFeature: registerUpdateFeature } = await import('@hyxf/vs-update');
    registerUpdateFeature(context, {
        metadataUrl: 'https://hyxf.github.io/project-atlas-vs/update/stable.json',
        repository: 'hyxf/project-atlas-vs',
        assetName: 'project-atlas-vs',
        displayName: 'Project Atlas',
        command: 'project-atlas.checkForUpdates',
        configurationSection: 'projectAtlas.update',
        statePrefix: 'projectAtlas.update',
    });
}
