-- Project-local Neovim settings.
-- Loaded only when `vim.o.exrc = true` is set in your own config.
-- Neovim asks you to trust this file once (or run `:trust`).

vim.opt_local.colorcolumn = '80'
vim.opt_local.expandtab = true
vim.opt_local.shiftwidth = 2
vim.opt_local.tabstop = 2

-- Hard-wrap Markdown prose at 80 columns (`gq` reflows a paragraph).
vim.api.nvim_create_autocmd('FileType', {
  pattern = 'markdown',
  callback = function()
    vim.opt_local.textwidth = 80
    vim.opt_local.spell = true
  end,
})
