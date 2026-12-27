const Tag = require('../models/Tag');
const User = require('../models/User');

exports.createTag = async (req, res) => {
  try {
    const { name, assignedOfficer } = req.body;

    const officer = await User.findById(assignedOfficer);
    if (!officer || officer.role !== 'officer') {
      return res.status(400).json({ message: 'Invalid officer' });
    }

    const tag = new Tag({ name, assignedOfficer });
    await tag.save();

    officer.assignedTags.push(name);
    await officer.save();

    res.status(201).json({ message: 'Tag created successfully', tag });
  } catch (error) {
    res.status(500).json({ message: 'Error creating tag', error: error.message });
  }
};

exports.getAllTags = async (req, res) => {
  try {
    const tags = await Tag.find().populate('assignedOfficer', 'name email');
    res.json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tags', error: error.message });
  }
};

exports.updateTag = async (req, res) => {
  try {
    const { assignedOfficer } = req.body;

    const officer = await User.findById(assignedOfficer);
    if (!officer || officer.role !== 'officer') {
      return res.status(400).json({ message: 'Invalid officer' });
    }

    const tag = await Tag.findByIdAndUpdate(
      req.params.id,
      { assignedOfficer },
      { new: true }
    ).populate('assignedOfficer', 'name email');

    res.json({ message: 'Tag updated successfully', tag });
  } catch (error) {
    res.status(500).json({ message: 'Error updating tag', error: error.message });
  }
};

exports.deleteTag = async (req, res) => {
  try {
    await Tag.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tag deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting tag', error: error.message });
  }
};
