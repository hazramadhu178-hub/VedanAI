import { getAllProjects, createProject, deleteProject } from '../models/projectModel.js';

export async function listProjects(req, res) {
    try {
        const projects = await getAllProjects();
        res.json(projects);
    } catch (err) {
        console.error('listProjects error:', err);
        res.status(500).json({ message: 'Failed to fetch projects.' });
    }
}

export async function addProject(req, res) {
    const { name, description, due_date } = req.body ?? {};
    if (!name?.trim() || !description?.trim()) {
        return res.status(400).json({ message: 'name and description are required.' });
    }
    try {
        const project = await createProject({ name: name.trim(), description: description.trim(), due_date });
        res.status(201).json(project);
    } catch (err) {
        console.error('addProject error:', err);
        res.status(500).json({ message: 'Failed to create project.' });
    }
}

export async function removeProject(req, res) {
    const { id } = req.params;
    try {
        const deleted = await deleteProject(id);
        if (!deleted) return res.status(404).json({ message: 'Project not found.' });
        res.json({ success: true });
    } catch (err) {
        console.error('removeProject error:', err);
        res.status(500).json({ message: 'Failed to delete project.' });
    }
}
