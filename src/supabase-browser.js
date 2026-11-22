import {createClient} from '@supabase/supabase-js';
import {createCloudService} from './cloud-service.js';
const config=window.LAKBAY_SUPABASE;
window.lakbaySupabase=config?.url&&config?.key?createClient(config.url,config.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce',storageKey:'lakbay-supabase-auth'}}):null;
window.lakbayRequest=createCloudService(window.lakbaySupabase);
window.dispatchEvent(new Event('lakbay-supabase-ready'));
