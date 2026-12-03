-- Adds mapx.error: the GSM MAP error name of a returnError (e.g. absentSubscriber).
-- gsm_old.localValue is shared by opCode and errorCode, so a column on it alone
-- also shows the operation of invokes; this keeps only the one inside errorCode.
local f_errcode = Field.new("gsm_old.errorCode")
local f_local = Field.new("gsm_old.localValue")

local mapx = Proto("mapx", "GSM MAP extras")
local pf_error = ProtoField.string("mapx.error", "MAP error")
mapx.fields = { pf_error }

function mapx.dissector(tvb, pinfo, tree)
  local errs = { f_errcode() }
  if #errs == 0 then return end
  local locals = { f_local() }
  for _, e in ipairs(errs) do
    for _, l in ipairs(locals) do
      if l.offset >= e.offset and l.offset < e.offset + e.len then
        local name = l.display:match("^(.-) %(%-?%d+%)$") or l.display
        tree:add(pf_error, name):set_generated()
      end
    end
  end
end

register_postdissector(mapx)
