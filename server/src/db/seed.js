// ============================================
// Seed
//
// Responsible for making sure the two default "profile" templates
// (Developer / ADS and Designer / UI UX) exist so the New Email
// screen always has two cards to show on a fresh install.
//
// Future improvements:
// - Let the user customize/reorder the seeded profiles from Settings
// - Support more than two default profiles (e.g. "Product Manager")
// ============================================

const templateRepository = require('./repositories/templateRepository');

function seedDefaultProfiles() {
  const existing = templateRepository.findDefaultProfiles();
  const hasDeveloper = existing.some((t) => t.category === 'Developer');
  const hasDesigner = existing.some((t) => t.category === 'Designer');

  if (!hasDeveloper) {
    templateRepository.create({
      name: 'Developer / ADS',
      subject: 'Application for Software Developer Role — {{yourName}}',
      htmlBody: `
        <p>Hello,</p>
        <p>I'm reaching out to apply for a Software Developer position on your team. I've attached my resume, which covers my experience across the stack, and I'd welcome the chance to talk about how I can contribute.</p>
        <p>Thank you for your time and consideration.</p>
        <p>Best regards,<br/>{{yourName}}</p>
      `.trim(),
      category: 'Developer',
      resumeId: null,
      isDefaultProfile: true,
    });
  }

  if (!hasDesigner) {
    templateRepository.create({
      name: 'Designer / UI UX',
      subject: 'Application for UI/UX Designer Role — {{yourName}}',
      htmlBody: `
        <p>Hello,</p>
        <p>I'm writing to apply for a UI/UX Designer position on your team. My resume is attached, along with a summary of the kind of product design work I focus on — I'd love to talk through how it lines up with what you're building.</p>
        <p>Thank you for your time and consideration.</p>
        <p>Best regards,<br/>{{yourName}}</p>
      `.trim(),
      category: 'Designer',
      resumeId: null,
      isDefaultProfile: true,
    });
  }
}

module.exports = { seedDefaultProfiles };
